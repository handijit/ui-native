import { act, fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";
import { useState } from "react";
import { AccessibilityInfo, PanResponder } from "react-native";
import type {
  GestureResponderEvent,
  PanResponderCallbacks,
  PanResponderGestureState,
} from "react-native";

import {
  BottomSheet,
  Checkbox,
  Chip,
  ChipGroup,
  Field,
  Input,
  MoneyInput,
  OtpInput,
  PasswordInput,
  QuantityStepper,
  Radio,
  RadioCard,
  RadioGroup,
  Rating,
  RatingInput,
  ReadOnlyValue,
  SearchField,
  SegmentedControl,
  Select,
  Switch,
  Text,
  Textarea,
  ThemeProvider,
  createTheme,
} from "../lib";
import type { ChipGroupProps } from "../lib";

const LIGHT = createTheme("light");
const DARK = createTheme("dark");

const withTheme = async (
  element: ReactElement,
  scheme: "light" | "dark" = "light"
) => await render(<ThemeProvider scheme={scheme}>{element}</ThemeProvider>);

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

const hidden = { includeHiddenElements: true };

type Node = { props: Record<string, unknown>; parent: Node | null };

/**
 * A group container (radiogroup, group) is not an accessibility element itself, so its children stay
 * focusable; it is found by its name and its role checked.
 */
const getGroup = (role: string, name: string): Node => {
  const group = screen.getByLabelText(name) as unknown as Node;
  expect(group.props.role).toBe(role);
  return group;
};

/** The nearest ancestor with a prop (the Modal host of a sheet). */
const ancestorWith = (node: Node, prop: string): Node => {
  let current: Node | null = node;
  while (current && current.props[prop] === undefined) current = current.parent;
  if (!current) throw new Error(`No ancestor with ${prop}`);
  return current;
};

describe("Field", () => {
  it("draws the label above, wires label, error and hint into the control and announces the error", async () => {
    const announce = jest
      .spyOn(AccessibilityInfo, "announceForAccessibility")
      .mockImplementation(() => undefined);
    await withTheme(
      <Field
        label="E-posta"
        isRequired
        error="E-posta adresi eksik."
        hint="Faturayı bu adrese göndeririz."
        testID="field"
      >
        {(props) => <Input {...props} type="email" value="" />}
      </Field>
    );
    const input = screen.getByLabelText("E-posta, zorunlu");
    expect(input.props.accessibilityHint).toBe(
      "E-posta adresi eksik. Faturayı bu adrese göndeririz."
    );
    expect(input.props.keyboardType).toBe("email-address");
    // Drawn once, read once (through the control).
    expect(screen.getByText("E-posta *", hidden)).toBeTruthy();
    expect(screen.getByText("E-posta adresi eksik.", hidden)).toBeTruthy();
    expect(screen.queryByText("E-posta adresi eksik.")).toBeNull();
    expect(
      screen.getByText("Faturayı bu adrese göndeririz.", hidden)
    ).toBeTruthy();
    expect(announce).toHaveBeenCalledWith("E-posta adresi eksik.");
    // The error frame.
    const frame = screen.getByTestId("field").children[1];
    expect(
      flat((frame as unknown as { props: { style: unknown } }).props.style)
        .borderColor
    ).toBe(LIGHT.color.dangerSolid);
  });

  it("can hide its label and stays quiet without an error", async () => {
    const announce = jest.spyOn(AccessibilityInfo, "announceForAccessibility");
    announce.mockClear();
    await withTheme(
      <Field label="Ara" isLabelHidden>
        {(props) => <Input {...props} value="" />}
      </Field>
    );
    const input = screen.getByLabelText("Ara");
    expect(input.props.accessibilityHint).toBeUndefined();
    expect(screen.queryByText("Ara", hidden)).toBeNull();
    expect(announce).not.toHaveBeenCalled();
  });
});

describe("ReadOnlyValue", () => {
  it("reads the label and value as one item", async () => {
    await withTheme(<ReadOnlyValue label="Plaka" value="34 ABC 123" />);
    expect(screen.getByLabelText("Plaka: 34 ABC 123")).toBeOnTheScreen();
    expect(screen.getByText("34 ABC 123")).toBeOnTheScreen();
  });
});

describe("Input", () => {
  it("types, clears, focuses in the primary colour and keeps a 44-point height", async () => {
    const Harness = () => {
      const [value, setValue] = useState("Ali");
      return (
        <Input
          aria-label="Ad"
          value={value}
          onChangeText={setValue}
          iconStart="search"
          isClearable
          onClear={onClear}
          onFocus={onFocus}
          onBlur={onBlur}
          testID="input"
        />
      );
    };
    const onClear = jest.fn();
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    await withTheme(<Harness />);
    const input = screen.getByLabelText("Ad");
    await fireEvent(input, "focus");
    expect(onFocus).toHaveBeenCalled();
    const frame = () => flat(screen.getByLabelText("Ad").parent?.props.style);
    expect(frame()).toMatchObject({
      borderColor: LIGHT.color.primary,
      borderWidth: 2,
      minHeight: 44,
    });
    await fireEvent(input, "blur");
    expect(onBlur).toHaveBeenCalled();
    expect(frame()).toMatchObject({
      borderColor: LIGHT.color.borderControl,
      borderWidth: 1,
    });
    await fireEvent.changeText(input, "Ayşe");
    expect(input.props.value).toBe("Ayşe");
    await fireEvent.press(screen.getByRole("button", { name: "Temizle" }));
    expect(screen.getByLabelText("Ad").props.value).toBe("");
    expect(onClear).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Temizle" })).toBeNull();
  });

  it.each([
    ["tel", "phone-pad"],
    ["number", "number-pad"],
    ["text", undefined],
  ] as const)("presets the %s keyboard", async (type, keyboard) => {
    await withTheme(<Input aria-label="Alan" type={type} />);
    expect(screen.getByLabelText("Alan").props.keyboardType).toBe(keyboard);
  });

  it("is disabled or read-only without a clear button", async () => {
    await withTheme(
      <>
        <Input
          aria-label="Kapalı"
          value="x"
          isClearable
          isDisabled
          iconStart="search"
          suffix="kg"
        />
        <Input aria-label="Salt" value="x" isClearable isReadOnly />
      </>
    );
    const off = screen.getByLabelText("Kapalı");
    expect(off.props.editable).toBe(false);
    expect(off).toBeDisabled();
    expect(flat(off.parent?.props.style).backgroundColor).toBe(
      LIGHT.color.bgDisabled
    );
    expect(screen.getByLabelText("Salt").props.editable).toBe(false);
    expect(screen.queryByRole("button", { name: "Temizle" })).toBeNull();
    expect(screen.getByText("kg", hidden)).toBeTruthy();
  });

  it("draws in dark colours", async () => {
    await withTheme(<Input aria-label="Ad" aria-invalid />, "dark");
    const input = screen.getByLabelText("Ad");
    expect(flat(input.props.style).color).toBe(DARK.color.text);
    expect(flat(input.parent?.props.style)).toMatchObject({
      borderColor: DARK.color.dangerSolid,
      backgroundColor: DARK.color.bgSurface,
    });
  });
});

describe("PasswordInput", () => {
  it("shows and hides the password", async () => {
    await withTheme(<PasswordInput aria-label="Şifre" value="gizli" />);
    expect(screen.getByLabelText("Şifre").props.secureTextEntry).toBe(true);
    await fireEvent.press(
      screen.getByRole("button", { name: "Şifreyi göster" })
    );
    expect(screen.getByLabelText("Şifre").props.secureTextEntry).toBe(false);
    await fireEvent.press(
      screen.getByRole("button", { name: "Şifreyi gizle" })
    );
    expect(screen.getByLabelText("Şifre").props.secureTextEntry).toBe(true);
  });

  it("takes its own button names and drops the button when disabled", async () => {
    await withTheme(
      <>
        <PasswordInput aria-label="PIN" showLabel="Göster" hideLabel="Gizle" />
        <PasswordInput aria-label="Eski" isDisabled />
      </>
    );
    await fireEvent.press(screen.getByRole("button", { name: "Göster" }));
    expect(screen.getByRole("button", { name: "Gizle" })).toBeOnTheScreen();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });
});

describe("Textarea", () => {
  it("counts characters against the limit", async () => {
    await withTheme(
      <>
        <Textarea aria-label="Not" value="Merhaba" maxLength={280} rows={3} />
        <Textarea aria-label="Boş" maxLength={10} />
        <Textarea
          aria-label="Sayaçsız"
          value="a"
          maxLength={10}
          hasCounter={false}
        />
      </>
    );
    const note = screen.getByLabelText("Not");
    expect(note.props.multiline).toBe(true);
    expect(note.props.maxLength).toBe(280);
    expect(screen.getByText("7 / 280")).toBeOnTheScreen();
    expect(screen.getByText("0 / 10")).toBeOnTheScreen();
    expect(screen.queryByText("1 / 10")).toBeNull();
  });
});

describe("MoneyInput", () => {
  const Harness = ({
    initial = null,
    onChange,
    ...rest
  }: {
    initial?: number | null;
    onChange?: (value: number | null) => void;
    max?: number;
    allowNegative?: boolean;
    currency?: string;
  }) => {
    const [value, setValue] = useState<number | null>(initial);
    return (
      <>
        <MoneyInput
          aria-label="Tutar"
          value={value}
          onChange={(next) => {
            setValue(next);
            onChange?.(next);
          }}
          {...rest}
        />
        <Text>{`değer:${value}`}</Text>
      </>
    );
  };

  it("shows grouped kuruş at rest and plain while typing", async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    const Wrapped = () => {
      const [value, setValue] = useState<number | null>(123456);
      return (
        <MoneyInput
          aria-label="Tutar"
          value={value}
          onChange={setValue}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      );
    };
    await withTheme(<Wrapped />);
    const input = screen.getByLabelText("Tutar");
    expect(input.props.value).toBe("1.234,56");
    expect(input.props.textAlign).toBe("right");
    expect(screen.getByText("TL", hidden)).toBeTruthy();
    await fireEvent(input, "focus");
    expect(screen.getByLabelText("Tutar").props.value).toBe("1234,56");
    await fireEvent.changeText(screen.getByLabelText("Tutar"), "2500,5");
    await fireEvent(screen.getByLabelText("Tutar"), "blur");
    expect(screen.getByLabelText("Tutar").props.value).toBe("2.500,50");
    expect(onFocus).toHaveBeenCalled();
    expect(onBlur).toHaveBeenCalled();
  });

  it("refuses a keystroke it cannot hold and past max", async () => {
    const onChange = jest.fn();
    await withTheme(<Harness onChange={onChange} max={100000} currency="₺" />);
    const input = () => screen.getByLabelText("Tutar");
    await fireEvent(input(), "focus");
    await fireEvent.changeText(input(), "12a");
    await fireEvent.changeText(input(), "-5");
    await fireEvent.changeText(input(), "1.000,01");
    expect(onChange).not.toHaveBeenCalled();
    expect(input().props.value).toBe("");
    await fireEvent.changeText(input(), "1.000");
    expect(onChange).toHaveBeenLastCalledWith(100000);
    expect(screen.getByText("değer:100000")).toBeOnTheScreen();
    expect(screen.getByText("₺", hidden)).toBeTruthy();
  });

  it("keeps a half-typed number and marks it invalid when left", async () => {
    await withTheme(<Harness initial={5000} allowNegative />);
    const input = () => screen.getByLabelText("Tutar");
    await fireEvent(input(), "focus");
    await fireEvent.changeText(input(), "1.250.");
    expect(screen.getByText("değer:null")).toBeOnTheScreen();
    // Not invalid while still typing.
    expect(flat(input().parent?.props.style).borderColor).toBe(
      LIGHT.color.primary
    );
    await fireEvent(input(), "blur");
    expect(input().props.value).toBe("1.250.");
    expect(flat(input().parent?.props.style).borderColor).toBe(
      LIGHT.color.dangerSolid
    );
    await fireEvent(input(), "focus");
    await fireEvent.changeText(input(), "");
    await fireEvent(input(), "blur");
    expect(input().props.value).toBe("");
    await fireEvent.changeText(input(), "-3");
    expect(screen.getByText("değer:-300")).toBeOnTheScreen();
  });
});

describe("SearchField", () => {
  it("searches, clears and submits", async () => {
    const onSubmit = jest.fn();
    const Harness = () => {
      const [query, setQuery] = useState("");
      return (
        <SearchField
          query={query}
          onQueryChange={setQuery}
          onSubmit={onSubmit}
        />
      );
    };
    await withTheme(<Harness />);
    const box = screen.getByRole("searchbox", { name: "Ara" });
    expect(box.props.placeholder).toBe("Ara");
    await fireEvent.changeText(box, "fren");
    await fireEvent(screen.getByLabelText("Ara"), "submitEditing");
    expect(onSubmit).toHaveBeenCalledWith("fren");
    await fireEvent.press(screen.getByRole("button", { name: "Temizle" }));
    expect(screen.getByLabelText("Ara").props.value).toBe("");
  });

  it("takes its own name and works without onSubmit", async () => {
    await withTheme(
      <SearchField label="Parça ara" query="a" onQueryChange={jest.fn()} />
    );
    await fireEvent(screen.getByLabelText("Parça ara"), "submitEditing");
    expect(screen.getByLabelText("Parça ara")).toBeOnTheScreen();
  });
});

describe("Checkbox", () => {
  it("toggles, names itself and reads its hint and error", async () => {
    const onChange = jest.fn();
    await withTheme(
      <Checkbox
        label="Koşulları kabul ediyorum"
        hint="Sözleşmeyi okuyun."
        error="Devam etmek için onaylayın."
        isChecked={false}
        onChange={onChange}
      />
    );
    const box = screen.getByRole("checkbox", {
      name: "Koşulları kabul ediyorum",
    });
    expect(box).not.toBeChecked();
    expect(box.props.accessibilityHint).toBe(
      "Devam etmek için onaylayın. Sözleşmeyi okuyun."
    );
    await fireEvent.press(box);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("is checked, mixed or disabled", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <Checkbox label="A" isChecked onChange={onChange} />
        <Checkbox
          label="B"
          isChecked={false}
          isIndeterminate
          onChange={onChange}
        />
        <Checkbox
          label="C"
          isChecked
          isDisabled
          hint="Kapalı"
          onChange={onChange}
        />
      </>
    );
    const checked = screen.getByRole("checkbox", { name: "A" });
    expect(checked).toBeChecked();
    expect(
      flat(
        (checked.children[0] as unknown as { props: { style: unknown } }).props
          .style
      ).backgroundColor
    ).toBe(LIGHT.color.primary);
    await fireEvent.press(checked);
    expect(onChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole("checkbox", { name: "B" })).toBePartiallyChecked();
    const off = screen.getByRole("checkbox", { name: "C" });
    expect(off).toBeDisabled();
    await fireEvent.press(off);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("draws checked in the dark primary", async () => {
    await withTheme(
      <Checkbox label="A" isChecked onChange={jest.fn()} />,
      "dark"
    );
    const box = screen.getByRole("checkbox", { name: "A" });
    expect(
      flat(
        (box.children[0] as unknown as { props: { style: unknown } }).props
          .style
      ).backgroundColor
    ).toBe(DARK.color.primary);
  });
});

describe("Switch", () => {
  it("switches, reads its state and is disabled", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <Switch
          label="Bildirimler"
          hint="Sipariş durumları"
          isChecked
          onChange={onChange}
        />
        <Switch
          label="Kapalı"
          isChecked={false}
          isDisabled
          onChange={onChange}
        />
        <Switch
          label="Hatalı"
          isChecked={false}
          error="Seçin."
          onChange={onChange}
        />
      </>
    );
    const on = screen.getByRole("switch", { name: "Bildirimler" });
    expect(on).toBeChecked();
    expect(on.props.accessibilityHint).toBe("Sipariş durumları");
    await fireEvent.press(on);
    expect(onChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole("switch", { name: "Kapalı" })).toBeDisabled();
    const invalid = screen.getByRole("switch", { name: "Hatalı" });
    expect(invalid.props.accessibilityHint).toBe("Seçin.");
    await fireEvent.press(invalid);
    expect(onChange).toHaveBeenLastCalledWith(true);
  });

  it("moves the thumb when the value changes, in dark too", async () => {
    const Harness = () => {
      const [on, setOn] = useState(false);
      return <Switch label="Koyu tema" isChecked={on} onChange={setOn} />;
    };
    await withTheme(<Harness />, "dark");
    const toggle = screen.getByRole("switch", { name: "Koyu tema" });
    await fireEvent.press(toggle);
    expect(screen.getByRole("switch", { name: "Koyu tema" })).toBeChecked();
  });
});

describe("Radio and RadioGroup", () => {
  it("chooses one in a named radiogroup", async () => {
    const Harness = () => {
      const [value, setValue] = useState<"kargo" | "magaza" | null>(null);
      return (
        <Field label="Teslimat" error="Bir teslimat seçin.">
          {(props) => (
            <RadioGroup
              {...props}
              label="Teslimat"
              value={value}
              onChange={setValue}
            >
              <Radio value="kargo" label="Kargo" hint="2 iş günü" />
              <Radio value="magaza" label="Mağazadan al" isDisabled />
            </RadioGroup>
          )}
        </Field>
      );
    };
    await withTheme(<Harness />);
    getGroup("radiogroup", "Teslimat");
    const cargo = screen.getByRole("radio", { name: "Kargo" });
    // The group is not a stop of its own: each item reads the question and the error.
    expect(cargo.props.accessibilityHint).toBe(
      "Teslimat. Bir teslimat seçin. 2 iş günü"
    );
    expect(cargo).not.toBeChecked();
    await fireEvent.press(cargo);
    expect(screen.getByRole("radio", { name: "Kargo" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Mağazadan al" })).toBeDisabled();
  });

  it("works on its own and as a disabled group, in dark", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <Radio
          value="a"
          label="Tek"
          isChecked
          onChange={onChange}
          error="Hata."
        />
        <Radio value="c" label="Boşta" />
        <RadioGroup label="Kapalı" value="b" onChange={onChange} isDisabled>
          <Radio value="b" label="Kapalı seçenek" />
        </RadioGroup>
      </>,
      "dark"
    );
    await fireEvent.press(screen.getByRole("radio", { name: "Tek" }));
    expect(onChange).toHaveBeenCalledWith("a");
    await fireEvent.press(screen.getByRole("radio", { name: "Boşta" }));
    const off = screen.getByRole("radio", { name: "Kapalı seçenek" });
    expect(off).toBeChecked();
    expect(off).toBeDisabled();
  });
});

describe("RadioCard", () => {
  it("selects a card in a group and reads its description", async () => {
    const Harness = () => {
      const [plan, setPlan] = useState<string | null>("aylik");
      return (
        <RadioGroup label="Plan" value={plan} onChange={setPlan} aria-invalid>
          <RadioCard
            value="aylik"
            title="Aylık"
            description="Her ay 99 TL"
            media={<Text>M</Text>}
          />
          <RadioCard value="yillik" title="Yıllık" />
        </RadioGroup>
      );
    };
    await withTheme(<Harness />);
    const monthly = screen.getByRole("radio", { name: "Aylık" });
    expect(monthly).toBeChecked();
    expect(monthly.props.accessibilityHint).toBe("Plan. Her ay 99 TL");
    expect(screen.queryByText("M")).toBeNull();
    await fireEvent.press(screen.getByRole("radio", { name: "Yıllık" }));
    expect(screen.getByRole("radio", { name: "Yıllık" })).toBeChecked();
    expect(
      flat(screen.getByRole("radio", { name: "Yıllık" }).props.style)
        .borderColor
    ).toBe(LIGHT.color.dangerSolid);
  });

  it("works on its own, selected or disabled, in dark", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <RadioCard value="x" title="Seçili" isSelected onChange={onChange} />
        <RadioCard value="y" title="Kapalı" description="Yok" isDisabled />
        <RadioCard value="z" title="Serbest" />
      </>,
      "dark"
    );
    const selected = screen.getByRole("radio", { name: "Seçili" });
    expect(flat(selected.props.style)).toMatchObject({
      borderColor: DARK.color.primary,
      backgroundColor: DARK.color.primarySoft,
      borderWidth: 2,
    });
    await fireEvent.press(selected);
    expect(onChange).toHaveBeenCalledWith("x");
    expect(screen.getByRole("radio", { name: "Kapalı" })).toBeDisabled();
    await fireEvent.press(screen.getByRole("radio", { name: "Serbest" }));
  });
});

describe("Chip", () => {
  it("toggles, shows a count and removes itself", async () => {
    const onPress = jest.fn();
    const onRemove = jest.fn();
    await withTheme(
      <Chip
        count={1234}
        isSelected
        onPress={onPress}
        onRemove={onRemove}
        size="sm"
      >
        Tümü
      </Chip>
    );
    const chip = screen.getByRole("button", { name: "Tümü (1.234)" });
    expect(chip).toBeSelected();
    expect(chip.props.hitSlop).toBe(4);
    await fireEvent.press(chip);
    expect(onPress).toHaveBeenCalled();
    await fireEvent.press(screen.getByRole("button", { name: "Kaldır: Tümü" }));
    expect(onRemove).toHaveBeenCalled();
  });

  it("is a plain label without an action and disabled with one", async () => {
    const onRemove = jest.fn();
    await withTheme(
      <>
        <Chip icon="star">Favori</Chip>
        <Chip onRemove={onRemove} isDisabled aria-label="Kapalı filtre">
          Marka
        </Chip>
      </>,
      "dark"
    );
    expect(screen.getByText("Favori")).toBeOnTheScreen();
    const remove = screen.getByRole("button", { name: "Kaldır: Marka" });
    expect(remove).toBeDisabled();
    await fireEvent.press(remove);
    expect(onRemove).not.toHaveBeenCalled();
  });
});

describe("ChipGroup", () => {
  const OPTIONS = [
    { value: "all", label: "Tümü", count: 6 },
    { value: "open", label: "Açık", icon: "clockHistory" as const },
    { value: "done", label: "Bitti", isDisabled: true },
  ];

  it("chooses one, and a second press undoes it", async () => {
    const Harness = () => {
      const [value, setValue] = useState<string | null>(null);
      return (
        <ChipGroup
          label="Durum"
          options={OPTIONS}
          value={value}
          onChange={setValue}
        />
      );
    };
    await withTheme(<Harness />);
    getGroup("radiogroup", "Durum");
    expect(
      screen.getByRole("radio", { name: "Tümü (6)" }).props.accessibilityHint
    ).toBe("Durum.");
    const all = () => screen.getByRole("radio", { name: "Tümü (6)" });
    await fireEvent.press(all());
    expect(all()).toBeChecked();
    await fireEvent.press(all());
    expect(all()).not.toBeChecked();
    expect(screen.getByRole("radio", { name: "Bitti" })).toBeDisabled();
  });

  it("chooses several in a scrolling strip", async () => {
    const onChange = jest.fn();
    const Harness = () => {
      const [value, setValue] = useState<string[]>(["open"]);
      return (
        <ChipGroup
          isMultiple
          layout="scroll"
          label="Filtre"
          options={OPTIONS}
          value={value}
          onChange={(next) => {
            setValue(next);
            onChange(next);
          }}
        />
      );
    };
    await withTheme(<Harness />, "dark");
    getGroup("group", "Filtre");
    await fireEvent.press(screen.getByRole("checkbox", { name: "Tümü (6)" }));
    expect(onChange).toHaveBeenLastCalledWith(["all", "open"]);
    await fireEvent.press(screen.getByRole("checkbox", { name: "Açık" }));
    expect(onChange).toHaveBeenLastCalledWith(["all"]);
  });

  it("lays amount tiles in a grid, disabled as a whole", async () => {
    const props: ChipGroupProps = {
      label: "Tutar",
      layout: "grid",
      columns: 2,
      isDisabled: true,
      options: [
        { value: "50", label: "50 TL" },
        { value: "100", label: "100 TL" },
      ],
      value: "50",
      onChange: jest.fn(),
      "aria-label": "Tutar, zorunlu",
    };
    await withTheme(<ChipGroup {...props} />);
    getGroup("radiogroup", "Tutar, zorunlu");
    const tile = screen.getByRole("radio", { name: "50 TL" });
    expect(tile).toBeDisabled();
    expect(flat(tile.parent?.props.style).minHeight).toBe(48);
    expect(flat(tile.parent?.parent?.props.style).width).toBe("50%");
  });
});

describe("SegmentedControl", () => {
  it("chooses a segment and keeps the others", async () => {
    const Harness = () => {
      const [value, setValue] = useState<"day" | "week" | "list">("day");
      return (
        <SegmentedControl
          label="Dönem"
          value={value}
          onChange={setValue}
          options={[
            { value: "day", label: "Gün" },
            { value: "week", label: "Hafta", icon: "clockHistory" },
            { value: "list", label: "Liste", isDisabled: true },
          ]}
        />
      );
    };
    await withTheme(<Harness />);
    getGroup("radiogroup", "Dönem");
    expect(
      screen.getByRole("radio", { name: "Gün" }).props.accessibilityHint
    ).toBe("Dönem.");
    const week = () => screen.getByRole("radio", { name: "Hafta" });
    await fireEvent.press(week());
    expect(week()).toBeChecked();
    expect(flat(week().props.style).backgroundColor).toBe(LIGHT.color.primary);
    expect(screen.getByRole("radio", { name: "Liste" })).toBeDisabled();
  });

  it("shows only icons, disabled and invalid, in dark", async () => {
    await withTheme(
      <SegmentedControl
        label="Görünüm"
        value="grid"
        onChange={jest.fn()}
        isIconOnly
        isDisabled
        aria-invalid
        options={[
          { value: "grid", label: "Izgara", icon: "image" },
          { value: "rows", label: "Satır" },
        ]}
      />,
      "dark"
    );
    expect(screen.queryByText("Izgara")).toBeNull();
    expect(screen.getByText("Satır")).toBeOnTheScreen();
    expect(screen.getByRole("radio", { name: "Izgara" })).toBeDisabled();
  });
});

describe("QuantityStepper", () => {
  it("steps within min and max", async () => {
    const Harness = () => {
      const [value, setValue] = useState(1);
      return (
        <QuantityStepper
          label="Adet"
          value={value}
          onChange={setValue}
          min={1}
          max={2}
        />
      );
    };
    await withTheme(<Harness />);
    const decrease = screen.getByRole("button", { name: "Azalt" });
    expect(decrease).toBeDisabled();
    await fireEvent.press(screen.getByRole("button", { name: "Artır" }));
    expect(screen.getByText("2")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "Artır" })).toBeDisabled();
    const value = screen.getByRole("adjustable", { name: "Adet" });
    expect(value).toHaveAccessibilityValue({ min: 1, max: 2, now: 2 });
    await fireEvent(value, "accessibilityAction", {
      nativeEvent: { actionName: "increment" },
    });
    await fireEvent(value, "accessibilityAction", {
      nativeEvent: { actionName: "decrement" },
    });
    expect(screen.getByText("1")).toBeOnTheScreen();
    await fireEvent(value, "accessibilityAction", {
      nativeEvent: { actionName: "decrement" },
    });
    expect(screen.getByText("1")).toBeOnTheScreen();
    await fireEvent(value, "accessibilityAction", {
      nativeEvent: { actionName: "increment" },
    });
    expect(screen.getByText("2")).toBeOnTheScreen();
  });

  it("is disabled or invalid, with its own button names, in dark", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <QuantityStepper
          label="Koli"
          value={1200}
          onChange={onChange}
          isDisabled
          decreaseLabel="Bir koli az"
          increaseLabel="Bir koli çok"
        />
        <QuantityStepper
          label="Kutu"
          aria-label="Kutu, zorunlu"
          aria-invalid
          value={0}
          onChange={onChange}
        />
      </>,
      "dark"
    );
    expect(screen.getByText("1.200")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "Bir koli çok" })).toBeDisabled();
    expect(
      screen.getByRole("adjustable", { name: "Kutu, zorunlu" })
    ).toBeOnTheScreen();
    await fireEvent.press(screen.getAllByRole("button", { name: "Artır" })[0]!);
    expect(onChange).toHaveBeenCalledWith(1);
  });
});

describe("Rating", () => {
  it("reads as one image and fills part of a star", async () => {
    await withTheme(<Rating value={3.46} count={1280} size="md" />);
    expect(
      screen.getByRole("img", { name: "5 üzerinden 3,5" })
    ).toBeOnTheScreen();
    expect(screen.getByText("(1.280)")).toBeOnTheScreen();
  });

  it("takes its own name, clamps the value, in dark", async () => {
    await withTheme(<Rating value={9} max={3} aria-label="Çok iyi" />, "dark");
    expect(screen.getByRole("img", { name: "Çok iyi" })).toBeOnTheScreen();
  });
});

describe("RatingInput", () => {
  it("chooses a star from 44-point radios", async () => {
    const Harness = () => {
      const [value, setValue] = useState<number | null>(null);
      return <RatingInput label="Puanınız" value={value} onChange={setValue} />;
    };
    await withTheme(<Harness />);
    getGroup("radiogroup", "Puanınız");
    const four = () => screen.getByRole("radio", { name: "5 üzerinden 4" });
    expect(flat(four().props.style)).toMatchObject({ width: 44, height: 44 });
    await fireEvent.press(four());
    expect(four()).toBeChecked();
  });

  it("is disabled or invalid, in dark", async () => {
    await withTheme(
      <>
        <RatingInput
          label="Kapalı"
          value={2}
          onChange={jest.fn()}
          isDisabled
          max={3}
        />
        <RatingInput
          label="Hatalı"
          value={null}
          onChange={jest.fn()}
          aria-invalid
          accessibilityHint="Puan verin."
        />
      </>,
      "dark"
    );
    expect(screen.getByRole("radio", { name: "3 üzerinden 2" })).toBeDisabled();
    getGroup("radiogroup", "Hatalı");
    expect(
      screen.getByRole("radio", { name: "5 üzerinden 1" }).props
        .accessibilityHint
    ).toBe("Hatalı. Puan verin.");
  });
});

describe("OtpInput", () => {
  const Harness = ({ onComplete }: { onComplete: (code: string) => void }) => {
    const [code, setCode] = useState("");
    return (
      <OtpInput
        label="Doğrulama kodu"
        value={code}
        onChange={setCode}
        onComplete={onComplete}
        length={4}
        testID="otp"
      />
    );
  };

  it("fills the boxes as you type and completes once", async () => {
    const onComplete = jest.fn();
    await withTheme(<Harness onComplete={onComplete} />);
    const input = screen.getByLabelText("Doğrulama kodu");
    expect(input.props.textContentType).toBe("oneTimeCode");
    await fireEvent(input, "focus");
    await fireEvent.changeText(input, "1a2");
    expect(screen.getByText("1", hidden)).toBeTruthy();
    expect(screen.getByText("2", hidden)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();
    await fireEvent.changeText(input, "1a2");
    await fireEvent.changeText(input, "1234");
    expect(onComplete).toHaveBeenCalledWith("1234");
    await fireEvent(input, "blur");
  });

  it("fills every box from a paste", async () => {
    const onComplete = jest.fn();
    await withTheme(<Harness onComplete={onComplete} />);
    await fireEvent.changeText(
      screen.getByLabelText("Doğrulama kodu"),
      "98 76 54"
    );
    expect(onComplete).toHaveBeenCalledWith("9876");
  });

  it("is disabled or invalid, in dark", async () => {
    await withTheme(
      <>
        <OtpInput label="Kod" value="12" onChange={jest.fn()} isDisabled />
        <OtpInput
          label="Kod 2"
          aria-label="Kod, zorunlu"
          value=""
          onChange={jest.fn()}
          aria-invalid
        />
      </>,
      "dark"
    );
    expect(screen.getByLabelText("Kod").props.editable).toBe(false);
    expect(screen.getByLabelText("Kod, zorunlu")).toBeOnTheScreen();
  });
});

describe("BottomSheet", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const finish = async () => {
    await act(async () => {
      jest.runAllTimers();
    });
  };

  it("opens with a title, closes by its button and unmounts after sliding out", async () => {
    const Harness = () => {
      const [isOpen, setOpen] = useState(true);
      return (
        <BottomSheet
          isOpen={isOpen}
          onClose={() => setOpen(false)}
          title="Sırala"
          footer={<Text>Altlık</Text>}
          testID="sheet"
        >
          <Text>Gövde</Text>
        </BottomSheet>
      );
    };
    await withTheme(<Harness />);
    await finish();
    expect(screen.getByRole("heading", { name: "Sırala" })).toBeOnTheScreen();
    expect(screen.getByText("Gövde")).toBeOnTheScreen();
    expect(screen.getByText("Altlık")).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
    await finish();
    expect(screen.queryByText("Gövde")).toBeNull();
  });

  it("closes on the backdrop and the back key unless it must be answered", async () => {
    const onClose = jest.fn();
    await withTheme(
      <BottomSheet isOpen onClose={onClose} title="Seç" testID="sheet">
        <Text>İçerik</Text>
      </BottomSheet>,
      "dark"
    );
    await fireEvent.press(screen.getByTestId("sheet-backdrop"));
    expect(onClose).toHaveBeenCalledTimes(1);
    await act(async () => {
      (
        ancestorWith(
          screen.getByTestId("sheet") as unknown as Node,
          "onRequestClose"
        ).props.onRequestClose as () => void
      )();
    });
    expect(onClose).toHaveBeenCalledTimes(2);

    onClose.mockClear();
    await withTheme(
      <BottomSheet
        isOpen
        onClose={onClose}
        title="Onay"
        isDismissible={false}
        testID="locked"
      >
        <Text>Cevap verin</Text>
      </BottomSheet>
    );
    expect(screen.queryByRole("button", { name: "Kapat" })).toBeNull();
    await fireEvent.press(screen.getByTestId("locked-backdrop"));
    await act(async () => {
      (
        ancestorWith(
          screen.getByTestId("locked") as unknown as Node,
          "onRequestClose"
        ).props.onRequestClose as () => void
      )();
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it("follows a drag and closes past the distance or speed", async () => {
    const configs: PanResponderCallbacks[] = [];
    const create = PanResponder.create.bind(PanResponder);
    const spy = jest
      .spyOn(PanResponder, "create")
      .mockImplementation((config) => {
        configs.push(config);
        return create(config);
      });
    const onClose = jest.fn();
    await withTheme(
      <BottomSheet isOpen onClose={onClose} title="Sürükle">
        <Text>İçerik</Text>
      </BottomSheet>
    );
    const config = configs.at(-1)!;
    const event = {} as GestureResponderEvent;
    const gesture = (dy: number, vy = 0, dx = 0) =>
      ({ dy, vy, dx }) as PanResponderGestureState;
    expect(config.onMoveShouldSetPanResponder?.(event, gesture(10))).toBe(true);
    expect(config.onMoveShouldSetPanResponder?.(event, gesture(2))).toBe(false);
    await act(async () => {
      config.onPanResponderMove?.(event, gesture(40));
      config.onPanResponderRelease?.(event, gesture(40));
      config.onPanResponderTerminate?.(event, gesture(0));
    });
    expect(onClose).not.toHaveBeenCalled();
    await act(async () => config.onPanResponderRelease?.(event, gesture(200)));
    await act(async () =>
      config.onPanResponderRelease?.(event, gesture(10, 2))
    );
    expect(onClose).toHaveBeenCalledTimes(2);

    configs.length = 0;
    await withTheme(
      <BottomSheet
        isOpen
        onClose={onClose}
        title="Kilitli"
        isDismissible={false}
      >
        <Text>İçerik</Text>
      </BottomSheet>
    );
    await act(async () =>
      configs.at(-1)!.onPanResponderRelease?.(event, gesture(300))
    );
    expect(onClose).toHaveBeenCalledTimes(2);
    spy.mockRestore();
  });
});

describe("Select", () => {
  const OPTIONS = [
    { value: "ist", label: "İstanbul" },
    { value: "ank", label: "Ankara" },
    { value: "izm", label: "İzmir", isDisabled: true },
    { value: "bur", label: "Bursa" },
    { value: "ada", label: "Adana" },
  ];

  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("opens a sheet, marks the chosen option and closes on a choice", async () => {
    const onChange = jest.fn();
    const Harness = () => {
      const [value, setValue] = useState<string | null>(null);
      return (
        <Field label="Şehir" isRequired>
          {(props) => (
            <Select
              {...props}
              label="Şehir"
              options={OPTIONS}
              value={value}
              icon="search"
              testID="city"
              onChange={(next) => {
                setValue(next);
                onChange(next);
              }}
            />
          )}
        </Field>
      );
    };
    await withTheme(<Harness />);
    const trigger = () =>
      screen.getByRole("button", { name: "Şehir, zorunlu" });
    expect(trigger()).toHaveAccessibilityValue({ text: "Seçin" });
    expect(trigger()).not.toBeExpanded();
    await fireEvent.press(trigger());
    expect(trigger()).toBeExpanded();
    expect(screen.getByRole("radio", { name: "İzmir" })).toBeDisabled();
    await fireEvent.press(screen.getByRole("radio", { name: "Ankara" }));
    expect(onChange).toHaveBeenCalledWith("ank");
    await act(async () => {
      jest.runAllTimers();
    });
    expect(trigger()).toHaveAccessibilityValue({ text: "Ankara" });
    await fireEvent.press(trigger());
    expect(screen.getByRole("radio", { name: "Ankara" })).toBeChecked();
    await fireEvent.press(screen.getByRole("radio", { name: "Ankara" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    await fireEvent.press(trigger());
    await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
    expect(trigger()).not.toBeExpanded();
  });

  it("is disabled or invalid with its own placeholder, in dark", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <Select
          label="İl"
          options={OPTIONS}
          value="ist"
          onChange={onChange}
          isDisabled
          icon="search"
        />
        <Select
          label="İlçe"
          options={OPTIONS}
          value={null}
          onChange={onChange}
          placeholder="İlçe seçin"
          aria-invalid
        />
      </>,
      "dark"
    );
    const off = screen.getByRole("button", { name: "İl" });
    expect(off).toBeDisabled();
    expect(off).toHaveAccessibilityValue({ text: "İstanbul" });
    const invalid = screen.getByRole("button", { name: "İlçe" });
    expect(invalid).toHaveAccessibilityValue({ text: "İlçe seçin" });
    expect(flat(invalid.props.style).borderColor).toBe(DARK.color.dangerSolid);
  });
});
