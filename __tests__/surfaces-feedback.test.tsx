import { act, fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";
import { AccessibilityInfo, Text as NativeText } from "react-native";

import {
  Alert,
  AppBar,
  Avatar,
  Badge,
  BottomTabBar,
  Button,
  Card,
  ChatBubble,
  ConfirmDialog,
  CountBadge,
  DescriptionList,
  Dialog,
  Divider,
  EmptyState,
  Icon,
  LabelsProvider,
  ListGroup,
  ListItem,
  Menu,
  MessageComposer,
  OfflineBanner,
  PageIndicator,
  Progress,
  SectionHeader,
  Skeleton,
  SkeletonText,
  StatusBadge,
  StatusDot,
  StatusTabs,
  Steps,
  StickyActionBar,
  Tabs,
  Text,
  TextLink,
  ThemeProvider,
  Timeline,
  ToastHub,
  TotalsList,
  useToast,
} from "../lib";
import type { Tone } from "../lib";
import { placeMenu } from "../lib/components/Menu/placement";

const withTheme = async (
  element: ReactElement,
  scheme: "light" | "dark" = "light"
) => await render(<ThemeProvider scheme={scheme}>{element}</ThemeProvider>);

const flat = (style: unknown): Record<string, unknown> =>
  Object.assign({}, ...[style].flat(Infinity as 1).filter(Boolean));

const TONES: Tone[] = ["info", "success", "warning", "danger", "neutral"];

describe("Card", () => {
  it("is a plain surface without an action and a selectable button with one", async () => {
    const onPress = jest.fn();
    await withTheme(
      <>
        <Card testID="plain" isFlush>
          <Text>İçerik</Text>
        </Card>
        <Card onPress={onPress} isSelected aria-label="Standart teslimat">
          <Text>Standart</Text>
        </Card>
      </>
    );
    expect(flat(screen.getByTestId("plain").props.style).padding).toBe(0);
    const card = screen.getByRole("button", { name: "Standart teslimat" });
    expect(card.props.accessibilityState).toMatchObject({ selected: true });
    expect(flat(card.props.style).borderColor).toBe("#2661fa");
    await fireEvent.press(card);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe("ListItem and ListGroup", () => {
  it("draws grouped rows with dividers, values, chevrons and a destructive row", async () => {
    const onOpen = jest.fn();
    const onDelete = jest.fn();
    const renderIcon = jest.fn((color: string) => (
      <Icon name="infoCircle" color={color} />
    ));
    await withTheme(
      <ListGroup aria-label="Hesap" testID="group">
        <ListItem
          title="Dil"
          description="Uygulamanın dili"
          value="Türkçe"
          renderIcon={renderIcon}
          onPress={onOpen}
        />
        <ListItem title="Sürüm" value="1.0.0" />
        <ListItem
          title="Hesabı sil"
          variant="destructive"
          renderIcon={renderIcon}
          onPress={onDelete}
        />
        <ListItem
          title="Kapalı"
          onPress={onOpen}
          isDisabled
          trailing={<Text>x</Text>}
        />
      </ListGroup>
    );
    // Four rows, three dividers.
    expect(screen.getByTestId("group").children).toHaveLength(7);
    const language = screen.getByRole("button", { name: "Dil, Türkçe" });
    expect(language.props.accessibilityHint).toBe("Uygulamanın dili");
    await fireEvent.press(language);
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(renderIcon).toHaveBeenCalledWith("#515b6e");
    expect(renderIcon).toHaveBeenCalledWith("#a1211b");
    expect(flat(screen.getByText("Hesabı sil").props.style).color).toBe(
      "#a1211b"
    );
    await fireEvent.press(screen.getByRole("button", { name: "Hesabı sil" }));
    expect(onDelete).toHaveBeenCalled();
    const disabled = screen.getByRole("button", { name: "Kapalı" });
    expect(disabled).toBeDisabled();
    await fireEvent.press(disabled);
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: /Sürüm/ })).toBeNull();
  });
});

describe("DescriptionList", () => {
  it("reads each term with its value and fills an empty value with a dash", async () => {
    await withTheme(
      <>
        <DescriptionList
          items={[
            { term: "Telefon", description: "0532 900 00 00" },
            { term: "E-posta", description: "" },
            {
              term: "Durum",
              description: <StatusBadge tone="success">Hazır</StatusBadge>,
            },
          ]}
        />
        <DescriptionList
          valueAlign="end"
          items={[{ term: "Adet", description: 3 }]}
        />
      </>
    );
    expect(screen.getByLabelText("Telefon, 0532 900 00 00")).toBeOnTheScreen();
    expect(screen.getByLabelText("E-posta, –")).toBeOnTheScreen();
    expect(screen.getByText("Hazır")).toBeOnTheScreen();
    expect(flat(screen.getByText("3").props.style).textAlign).toBe("right");
  });
});

describe("TotalsList", () => {
  it("draws deductions in the danger colour and emphasises the total", async () => {
    await withTheme(
      <TotalsList
        items={[
          { term: "Ara toplam", description: "1.200,00 TL" },
          { term: "İskonto", description: "-120,00 TL" },
          { term: "Kargo", description: "Ücretsiz", isNegative: false },
          { term: "Genel toplam", description: "1.080,00 TL", isTotal: true },
        ]}
      />
    );
    expect(flat(screen.getByText("-120,00 TL").props.style).color).toBe(
      "#a1211b"
    );
    expect(flat(screen.getByText("1.200,00 TL").props.style).color).toBe(
      "#091122"
    );
    expect(flat(screen.getByText("1.080,00 TL").props.style)).toMatchObject({
      fontSize: 18,
      fontWeight: "700",
    });
    expect(
      screen.getByLabelText("Genel toplam, 1.080,00 TL")
    ).toBeOnTheScreen();
  });
});

describe("SectionHeader and Divider", () => {
  it("names the section as a heading with its link", async () => {
    const onPress = jest.fn();
    await withTheme(
      <>
        <SectionHeader
          title="Siparişler"
          description="Son 30 gün"
          size="sm"
          action={<TextLink onPress={onPress}>Tümü</TextLink>}
        />
        <SectionHeader title="Adresler" />
        <Divider testID="rule" />
        <Divider label="veya" />
      </>
    );
    expect(
      screen.getByRole("heading", { name: "Siparişler" })
    ).toBeOnTheScreen();
    expect(screen.getByText("Son 30 gün")).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("link", { name: "Tümü" }));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getByTestId("rule").props.role).toBe("separator");
    expect(screen.getByLabelText("veya")).toBeOnTheScreen();
  });
});

describe("TextLink", () => {
  it("keeps a 44-point standalone target and works inline", async () => {
    const onPress = jest.fn();
    await withTheme(
      <>
        <TextLink onPress={onPress} hasArrow tone="muted" size="sm">
          Şifremi unuttum
        </TextLink>
        <Text>
          Devam ederek{" "}
          <TextLink variant="inline" onPress={onPress} aria-label="Koşullar">
            koşulları
          </TextLink>{" "}
          kabul edersiniz.
        </Text>
      </>
    );
    const link = screen.getByRole("link", { name: "Şifremi unuttum" });
    expect(flat(link.props.style).minHeight).toBe(44);
    await fireEvent.press(link);
    await fireEvent.press(screen.getByText("koşulları"));
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(flat(screen.getByText("koşulları").props.style)).toMatchObject({
      textDecorationLine: "underline",
      color: "#053dea",
    });
  });
});

describe("AppBar", () => {
  it("goes back, shows the title and actions, and pads for the status bar", async () => {
    const onBack = jest.fn();
    await withTheme(
      <AppBar
        title="Sipariş"
        subtitle="3 ürün"
        onBack={onBack}
        testID="bar"
        actions={<Menu items={[]} />}
      />
    );
    expect(screen.getByRole("heading", { name: "Sipariş" })).toBeOnTheScreen();
    expect(screen.getByText("3 ürün")).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole("button", { name: "Geri" }));
    expect(onBack).toHaveBeenCalled();
    expect(flat(screen.getByTestId("bar").props.style).paddingTop).toBe(0);
    expect(
      screen.getByRole("button", { name: "Diğer işlemler" })
    ).toBeOnTheScreen();
  });

  it("can sit flat under a navigator header without a back button", async () => {
    await withTheme(
      <AppBar title="Ana sayfa" hasSafeAreaTop={false} isFlat testID="bar" />
    );
    expect(flat(screen.getByTestId("bar").props.style).borderBottomWidth).toBe(
      0
    );
    expect(screen.queryByRole("button", { name: "Geri" })).toBeNull();
  });
});

describe("Tabs and StatusTabs", () => {
  it("selects a tab and announces the selected one with its count", async () => {
    const onChange = jest.fn();
    await withTheme(
      <Tabs
        aria-label="Bölümler"
        activeId="a"
        onChange={onChange}
        items={[
          { id: "a", label: "Özet" },
          { id: "b", label: "Kalemler", count: 4 },
        ]}
      />
    );
    const active = screen.getByRole("tab", { name: "Özet", selected: true });
    await fireEvent.press(active);
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole("tab", { name: "Kalemler, 4" }));
    expect(onChange).toHaveBeenCalledWith("b");
    expect(flat(active.props.style).flex).toBe(1);
  });

  it("scrolls status tabs that always show their counts", async () => {
    await withTheme(
      <StatusTabs
        aria-label="Sipariş durumları"
        activeId="open"
        onChange={jest.fn()}
        testID="status"
        items={[
          { id: "open", label: "Açık", count: 12 },
          { id: "all", label: "Tümü", count: null },
        ]}
      />,
      "dark"
    );
    expect(screen.getByTestId("status").props.horizontal).toBe(true);
    expect(
      screen.getByRole("tab", { name: "Açık, 12", selected: true })
    ).toBeOnTheScreen();
    expect(screen.getByRole("tab", { name: "Tümü, –" })).toBeOnTheScreen();
  });
});

describe("BottomTabBar", () => {
  it("selects tabs, names the badge, draws a custom label and pads for the home indicator", async () => {
    const onSelect = jest.fn();
    const renderIcon = jest.fn((color: string) => (
      <Icon name="search" color={color} />
    ));
    await withTheme(
      <BottomTabBar
        aria-label="Ana menü"
        activeKey="home"
        onSelect={onSelect}
        testID="tabs"
        items={[
          { key: "home", label: "Ana sayfa", renderIcon },
          { key: "chat", label: "Mesajlar", renderIcon, badge: 3 },
          { key: "cart", label: "Sepet", renderIcon, badge: 120 },
          {
            key: "brand",
            label: "Beta",
            renderIcon,
            renderLabel: (isActive) => <Text>{isActive ? "on" : "off"}</Text>,
          },
        ]}
      />
    );
    expect(
      screen.getByRole("tab", { name: "Ana sayfa", selected: true })
    ).toBeOnTheScreen();
    await fireEvent.press(
      screen.getByRole("tab", { name: "Mesajlar, 3 yeni" })
    );
    expect(onSelect).toHaveBeenCalledWith("chat");
    expect(
      screen.getByRole("tab", { name: "Sepet, 99+ yeni" })
    ).toBeOnTheScreen();
    expect(screen.getByText("off")).toBeOnTheScreen();
    expect(renderIcon).toHaveBeenCalledWith("#2661fa", true);
    expect(renderIcon).toHaveBeenCalledWith("#626c7f", false);
    expect(screen.getByTestId("tabs").props.role).toBe("tablist");
    const tab = screen.getByRole("tab", { name: "Beta" });
    expect(flat(tab.props.style).minHeight).toBeGreaterThanOrEqual(44);
  });
});

describe("StickyActionBar", () => {
  it("puts the summary on the left and the actions on the right", async () => {
    await withTheme(
      <>
        <StickyActionBar
          info="Toplam 1.234,56 TL"
          aria-label="Sepet"
          testID="bar"
        >
          <Button>Ödemeye geç</Button>
        </StickyActionBar>
        <StickyActionBar info={<Text>Özel</Text>} hasSafeAreaBottom={false}>
          <Button>Kaydet</Button>
        </StickyActionBar>
        <StickyActionBar>
          <Button>Devam et</Button>
        </StickyActionBar>
      </>
    );
    expect(screen.getByTestId("bar").props.role).toBe("toolbar");
    expect(screen.getByText("Toplam 1.234,56 TL")).toBeOnTheScreen();
    expect(screen.getByText("Özel")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "Devam et" })).toBeOnTheScreen();
  });
});

describe("PageIndicator", () => {
  it("reads the page and pages with the screen reader's adjust actions", async () => {
    const onChange = jest.fn();
    await withTheme(
      <>
        <PageIndicator
          count={3}
          index={0}
          onChange={onChange}
          aria-label="Görseller"
          testID="dots"
        />
        <PageIndicator count={2} index={1} />
      </>
    );
    const dots = screen.getByTestId("dots");
    expect(dots.props.accessibilityRole).toBe("adjustable");
    expect(dots.props["aria-label"]).toBe("Görseller, Sayfa 1 / 3");
    await fireEvent(dots, "accessibilityAction", {
      nativeEvent: { actionName: "increment" },
    });
    expect(onChange).toHaveBeenCalledWith(1);
    await fireEvent(dots, "accessibilityAction", {
      nativeEvent: { actionName: "decrement" },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("Sayfa 2 / 2")).toBeOnTheScreen();
  });
});

describe("Steps", () => {
  const steps = [
    { id: "cart", label: "Sepet" },
    { id: "address", label: "Adres" },
    { id: "pay", label: "Ödeme" },
    { id: "done", label: "Onay" },
  ];

  it("shows a wizard's step with labels.stepOf", async () => {
    await withTheme(
      <Steps steps={steps} currentIndex={1} aria-label="Sipariş" />
    );
    expect(screen.getByText("Adım 2 / 4 · Adres")).toBeOnTheScreen();
    expect(
      screen.getByRole("progressbar", { name: "Sipariş, Adım 2 / 4 · Adres" })
    ).toBeOnTheScreen();
  });

  it("draws an order's stepper with done, current and coming stages", async () => {
    await withTheme(
      <>
        <Steps
          steps={steps}
          currentIndex={2}
          variant="stepper"
          aria-label="Durum"
        />
        <Steps steps={steps.slice(0, 1)} currentIndex={9} />
      </>,
      "dark"
    );
    expect(
      screen.getByLabelText("Adım 1 / 4, Sepet, tamamlandı")
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText("Adım 3 / 4, Ödeme, şu anki adım")
    ).toBeOnTheScreen();
    expect(screen.getByLabelText("Adım 4 / 4, Onay")).toBeOnTheScreen();
    expect(screen.getByText("Adım 1 / 1 · Sepet")).toBeOnTheScreen();
  });
});

describe("Timeline", () => {
  it("reads each event with its time and status", async () => {
    await withTheme(
      <Timeline
        aria-label="Sipariş geçmişi"
        events={[
          {
            id: "1",
            title: "Sipariş alındı",
            time: "09:30",
            description: "Web",
          },
          {
            id: "2",
            title: "Kargoda",
            status: "current",
            description: <Text>Aras</Text>,
          },
          { id: "3", title: "Ödeme", status: "failed" },
          { id: "4", title: "Teslim", status: "pending" },
        ]}
      />
    );
    expect(
      screen.getByLabelText("Sipariş alındı, 09:30, Web, Tamamlandı")
    ).toBeOnTheScreen();
    expect(screen.getByLabelText("Kargoda, Sürüyor")).toBeOnTheScreen();
    expect(screen.getByLabelText("Ödeme, Başarısız")).toBeOnTheScreen();
    expect(screen.getByLabelText("Teslim, Bekliyor")).toBeOnTheScreen();
  });
});

describe("Badge, StatusBadge, StatusDot, CountBadge", () => {
  it.each(TONES)(
    "draws the %s tone in every variant with its word",
    async (tone) => {
      await withTheme(
        <>
          <Badge tone={tone}>Yumuşak</Badge>
          <Badge
            tone={tone}
            variant="solid"
            renderIcon={(c) => <Icon name="star" color={c} />}
          >
            Dolu
          </Badge>
          <Badge tone={tone} variant="outline">
            Çerçeve
          </Badge>
          <StatusBadge tone={tone}>Durum</StatusBadge>
          <StatusDot tone={tone} label="Nokta" />
        </>
      );
      for (const word of ["Yumuşak", "Dolu", "Çerçeve", "Durum", "Nokta"]) {
        expect(screen.getByText(word)).toBeOnTheScreen();
      }
    }
  );

  it("uses the status roles", async () => {
    await withTheme(
      <>
        <Badge variant="solid" tone="danger" testID="solid">
          Gecikti
        </Badge>
        <StatusBadge tone="warning">Onay bekliyor</StatusBadge>
        <StatusDot label="Kapalı" />
        <Badge>Taslak</Badge>
      </>
    );
    expect(flat(screen.getByTestId("solid").props.style).backgroundColor).toBe(
      "#c2362e"
    );
    expect(flat(screen.getByText("Onay bekliyor").props.style).color).toBe(
      "#8a4b00"
    );
  });

  it("counts up to 99+, hides at zero and can be decorative", async () => {
    await withTheme(
      <>
        <CountBadge count={5} testID="five" tone="primary" />
        <CountBadge count={150} tone="neutral" />
        <CountBadge count={0} testID="zero" />
        <CountBadge count={2} aria-label="2 okunmamış mesaj" />
        <CountBadge count={7} isDecorative testID="quiet" />
      </>
    );
    expect(screen.getByLabelText("5 yeni")).toBeOnTheScreen();
    expect(screen.getByText("99+")).toBeOnTheScreen();
    expect(screen.queryByTestId("zero")).toBeNull();
    expect(screen.getByLabelText("2 okunmamış mesaj")).toBeOnTheScreen();
    expect(
      screen.getByTestId("quiet", { includeHiddenElements: true }).props[
        "aria-hidden"
      ]
    ).toBe(true);
  });
});

describe("Alert", () => {
  it("announces danger and warning at once and the others politely", async () => {
    const onClose = jest.fn();
    await withTheme(
      <>
        <Alert
          tone="danger"
          title="Ödeme alınamadı"
          testID="danger"
          onClose={onClose}
        >
          Kartınızı kontrol edin.
        </Alert>
        <Alert
          tone="warning"
          testID="warning"
          action={<Button size="small">Düzelt</Button>}
        >
          Adres eksik.
        </Alert>
        <Alert testID="info">
          <Text>Özel içerik</Text>
        </Alert>
        <Alert tone="success" testID="success">
          Kaydedildi.
        </Alert>
      </>
    );
    expect(screen.getByTestId("danger").props.role).toBe("alert");
    expect(screen.getByTestId("warning").props.role).toBe("alert");
    expect(screen.getByTestId("info").props.role).toBe("status");
    expect(screen.getByTestId("success").props["aria-live"]).toBe("polite");
    await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
    expect(onClose).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Düzelt" })).toBeOnTheScreen();
    expect(screen.getByText("Özel içerik")).toBeOnTheScreen();
  });
});

describe("EmptyState and OfflineBanner", () => {
  it("says what is missing and offers the next step", async () => {
    await withTheme(
      <EmptyState
        icon="search"
        title="Henüz sipariş yok"
        description="İlk siparişinizi vitrinden verin."
        action={<Button>Alışverişe başla</Button>}
        secondaryAction={<TextLink onPress={jest.fn()}>Yardım</TextLink>}
      />
    );
    expect(
      screen.getByRole("heading", { name: "Henüz sipariş yok" })
    ).toBeOnTheScreen();
    expect(
      screen.getByRole("button", { name: "Alışverişe başla" })
    ).toBeOnTheScreen();
  });

  it("offers labels.retry in the error tone", async () => {
    const onRetry = jest.fn();
    await withTheme(
      <>
        <EmptyState
          tone="error"
          title="Siparişler yüklenemedi"
          onRetry={onRetry}
          testID="error"
        />
        <EmptyState title="Boş" />
      </>,
      "dark"
    );
    expect(screen.getByTestId("error").props.role).toBe("alert");
    await fireEvent.press(screen.getByRole("button", { name: "Yeniden dene" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("shows the offline strip with an optional retry", async () => {
    const onRetry = jest.fn();
    await withTheme(
      <>
        <OfflineBanner onRetry={onRetry} testID="offline" />
        <OfflineBanner message="Çevrimdışı çalışıyorsunuz." />
      </>
    );
    expect(screen.getByText("İnternet bağlantısı yok.")).toBeOnTheScreen();
    expect(screen.getByTestId("offline").props.role).toBe("alert");
    await fireEvent.press(screen.getByRole("button", { name: "Yeniden dene" }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByText("Çevrimdışı çalışıyorsunuz.")).toBeOnTheScreen();
  });
});

describe("Progress", () => {
  it("reports its value and shows a label and the percentage", async () => {
    await withTheme(
      <>
        <Progress value={40} label="Yedek alınıyor" isValueVisible />
        <Progress
          value={3}
          max={5}
          valueText="3 / 5 fotoğraf"
          aria-label="Yükleme"
          tone="success"
          size="sm"
          isValueVisible
        />
        <Progress value={150} max={0} aria-label="Taşan" tone="danger" />
        <Progress value={-1} aria-label="Eksi" tone="warning" />
      </>
    );
    const bar = screen.getByRole("progressbar", { name: "Yedek alınıyor" });
    expect(bar).toHaveAccessibilityValue({
      min: 0,
      max: 100,
      now: 40,
      text: "%40",
    });
    expect(screen.getByText("%40")).toBeOnTheScreen();
    expect(screen.getByText("3 / 5 fotoğraf")).toBeOnTheScreen();
    expect(
      screen.getByRole("progressbar", { name: "Taşan" })
    ).toHaveAccessibilityValue({
      now: 1,
      max: 1,
    });
    expect(
      screen.getByRole("progressbar", { name: "Eksi" })
    ).toHaveAccessibilityValue({
      now: 0,
    });
  });
});

describe("Avatar", () => {
  it("shows initials in Turkish capitals and the image until it fails", async () => {
    await withTheme(
      <>
        <Avatar name="ilhan yılmaz" size="lg" hasRing testID="initials" />
        <Avatar name="Ayşe" size="sm" shape="rounded" />
        <Avatar
          name="Beta Otomotiv"
          imageUrl="https://example.com/a.png"
          size="xl"
          testID="photo"
        />
      </>
    );
    expect(screen.getByText("İY")).toBeOnTheScreen();
    expect(screen.getByText("A")).toBeOnTheScreen();
    expect(screen.getByRole("img", { name: "ilhan yılmaz" })).toBeOnTheScreen();
    expect(flat(screen.getByTestId("initials").props.style).borderWidth).toBe(
      2
    );
    expect(screen.queryByText("BO")).toBeNull();
    await fireEvent(screen.getByTestId("photo-image"), "error");
    expect(screen.getByText("BO")).toBeOnTheScreen();
  });
});

describe("Skeleton", () => {
  it("is hidden by default and announces loading when named", async () => {
    await withTheme(
      <>
        <Skeleton testID="block" />
        <Skeleton variant="circle" height={40} aria-label />
        <SkeletonText
          lines={2}
          aria-label="Siparişler yükleniyor"
          testID="text"
        />
        <SkeletonText lines={1} variant="small" testID="one" />
      </>
    );
    expect(
      screen.getByTestId("block", { includeHiddenElements: true }).props[
        "aria-hidden"
      ]
    ).toBe(true);
    expect(
      screen.getByRole("progressbar", { name: "Yükleniyor" })
    ).toBeOnTheScreen();
    expect(
      screen.getByRole("progressbar", { name: "Siparişler yükleniyor" })
    ).toBeOnTheScreen();
    expect(screen.getByTestId("text").children).toHaveLength(2);
    expect(
      screen.getByTestId("one", { includeHiddenElements: true }).children
    ).toHaveLength(1);
  });

  it("stands still when the system reduces motion and follows later changes", async () => {
    const isReduced = AccessibilityInfo.isReduceMotionEnabled as jest.Mock;
    isReduced.mockResolvedValueOnce(true);
    let listener: (value: boolean) => void = () => undefined;
    const remove = jest.fn();
    (AccessibilityInfo.addEventListener as jest.Mock).mockImplementationOnce(
      (_event: string, handler: (value: boolean) => void) => {
        listener = handler;
        return { remove };
      }
    );
    const { unmount } = await withTheme(<Skeleton testID="still" />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(isReduced).toHaveBeenCalled();
    await act(async () => listener(false));
    await unmount();
    expect(remove).toHaveBeenCalled();
  });

  it("ignores the motion setting once unmounted", async () => {
    let resolve: (value: boolean) => void = () => undefined;
    (AccessibilityInfo.isReduceMotionEnabled as jest.Mock).mockReturnValueOnce(
      new Promise<boolean>((done) => (resolve = done))
    );
    const { unmount } = await withTheme(<Skeleton />);
    await unmount();
    await act(async () => resolve(true));
  });
});

describe("Dialog and ConfirmDialog", () => {
  it("draws [Vazgeç] [primary] with the primary on the right", async () => {
    const onClose = jest.fn();
    const onSave = jest.fn();
    await withTheme(
      <Dialog
        isOpen
        onClose={onClose}
        title="Adresi kaydet"
        description="Teslimatlar bu adrese gelir."
        primaryAction={{ label: "Kaydet", onPress: onSave }}
        testID="dialog"
      >
        <Text>Form</Text>
      </Dialog>
    );
    expect(
      screen.getByRole("heading", { name: "Adresi kaydet" })
    ).toBeOnTheScreen();
    const buttons = screen.getAllByRole("button");
    expect(buttons.map((b) => b.props.accessibilityLabel)).toEqual([
      "Vazgeç",
      "Kaydet",
    ]);
    expect(screen.getByTestId("dialog").props.role).toBe("dialog");
    await fireEvent.press(screen.getByRole("button", { name: "Kaydet" }));
    expect(onSave).toHaveBeenCalled();
    await fireEvent.press(screen.getByRole("button", { name: "Vazgeç" }));
    await fireEvent.press(
      screen.getByTestId("dialog-backdrop", { includeHiddenElements: true })
    );
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("takes a footer of its own, keeps the backdrop closed and renders nothing when shut", async () => {
    const onClose = jest.fn();
    const { rerender } = await withTheme(
      <Dialog
        isOpen
        onClose={onClose}
        title="Bilgi"
        isBackdropDismissable={false}
        footer={<Button onPress={onClose}>Anladım</Button>}
        testID="info"
      />,
      "dark"
    );
    await fireEvent.press(
      screen.getByTestId("info-backdrop", { includeHiddenElements: true })
    );
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Anladım" })).toBeOnTheScreen();
    await rerender(
      <ThemeProvider>
        <Dialog isOpen={false} onClose={onClose} title="Bilgi" />
        <Dialog isOpen onClose={onClose} title="Yalnız başlık" />
      </ThemeProvider>
    );
    expect(screen.queryByText("Bilgi")).toBeNull();
    expect(screen.getByText("Yalnız başlık")).toBeOnTheScreen();
  });

  it("confirms a destructive action with a danger primary that spins while it runs", async () => {
    let finish: () => void = () => undefined;
    const onConfirm = jest.fn(
      () => new Promise<void>((done) => (finish = done))
    );
    const onClose = jest.fn();
    await withTheme(
      <ConfirmDialog
        isOpen
        onClose={onClose}
        onConfirm={onConfirm}
        title="İş emri silinsin mi?"
        description="Bu işlem geri alınamaz."
        confirmLabel="Sil"
        variant="destructive"
      />
    );
    const remove = screen.getByRole("button", { name: "Sil" });
    expect(flat(remove.props.style).backgroundColor).toBe("#c2362e");
    await fireEvent.press(remove);
    expect(onConfirm).toHaveBeenCalled();
    expect(
      screen.getByRole("button", { name: "Sil" }).props.accessibilityState
    ).toMatchObject({
      busy: true,
    });
    const cancel = screen.getByRole("button", { name: "Vazgeç" });
    expect(cancel).toBeDisabled();
    await act(async () => finish());
    expect(screen.getByRole("button", { name: "Vazgeç" })).toBeEnabled();
    await fireEvent.press(screen.getByRole("button", { name: "Vazgeç" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("uses a primary confirm for neutral questions and a custom cancel label", async () => {
    await withTheme(
      <ConfirmDialog
        isOpen
        onClose={jest.fn()}
        onConfirm={jest.fn()}
        title="Çıkış yapılsın mı?"
        confirmLabel="Çıkış yap"
        cancelLabel="Kal"
      />
    );
    expect(
      flat(screen.getByRole("button", { name: "Çıkış yap" }).props.style)
        .backgroundColor
    ).toBe("#2661fa");
    expect(screen.getByRole("button", { name: "Kal" })).toBeOnTheScreen();
  });
});

describe("Menu", () => {
  it("opens from ⋯, runs an item, draws the destructive one in red and closes outside", async () => {
    const onEdit = jest.fn();
    const onDelete = jest.fn();
    await withTheme(
      <Menu
        testID="menu"
        label="Sipariş işlemleri"
        items={[
          {
            id: "edit",
            label: "Düzenle",
            onSelect: onEdit,
            renderIcon: (c) => <Icon name="search" color={c} />,
          },
          { id: "off", label: "Arşivle", onSelect: onEdit, isDisabled: true },
          { id: "delete", label: "Sil", onSelect: onDelete, isDanger: true },
        ]}
      />
    );
    expect(screen.queryByRole("menuitem", { name: "Sil" })).toBeNull();
    await fireEvent.press(
      screen.getByRole("button", { name: "Sipariş işlemleri" })
    );
    expect(flat(screen.getByText("Sil").props.style).color).toBe("#a1211b");
    expect(screen.getByRole("menuitem", { name: "Arşivle" })).toBeDisabled();
    await fireEvent.press(screen.getByRole("menuitem", { name: "Düzenle" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menuitem", { name: "Düzenle" })).toBeNull();
    await fireEvent.press(
      screen.getByRole("button", { name: "Sipariş işlemleri" })
    );
    await fireEvent.press(
      screen.getByTestId("menu-outside", { includeHiddenElements: true })
    );
    expect(screen.queryByRole("menuitem", { name: "Sil" })).toBeNull();
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("places itself under the trigger, or over it near the bottom edge", () => {
    const window = { width: 400, height: 800 };
    expect(
      placeMenu({ x: 340, y: 40, width: 44, height: 44 }, window, 152, "end")
    ).toEqual({
      top: 88,
      right: 16,
    });
    expect(
      placeMenu({ x: 2, y: 700, width: 44, height: 44 }, window, 152, "start")
    ).toEqual({
      bottom: 104,
      left: 8,
    });
    // No room above either: it stays below.
    expect(
      placeMenu(
        { x: 20, y: 60, width: 44, height: 44 },
        { width: 400, height: 200 },
        152,
        "start"
      )
    ).toEqual({
      top: 108,
      left: 20,
    });
  });
});

describe("ToastHub", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const Trigger = ({
    onReady,
  }: {
    onReady: (api: ReturnType<typeof useToast>) => void;
  }) => {
    onReady(useToast());
    return null;
  };

  it("keeps at most three, announces each and lets them go after 4 seconds", async () => {
    const announce = jest.spyOn(AccessibilityInfo, "announceForAccessibility");
    let toast: ReturnType<typeof useToast> | null = null;
    await withTheme(
      <ToastHub bottomOffset={56}>
        <Trigger onReady={(api) => (toast = api)} />
      </ToastHub>
    );
    const api = () => toast as unknown as ReturnType<typeof useToast>;
    await act(async () => {
      api().success("Kaydedildi.");
      api().error("Kaydedilemedi: bağlantı yok.");
      api().info("Yeni sürüm var.");
      api().show("Dördüncü");
    });
    expect(announce).toHaveBeenCalledWith("Kaydedildi.");
    expect(screen.queryByText("Kaydedildi.")).toBeNull();
    expect(screen.getByText("Dördüncü")).toBeOnTheScreen();
    expect(screen.getAllByRole("button", { name: "Kapat" })).toHaveLength(3);
    await act(async () => {
      jest.advanceTimersByTime(4000);
    });
    expect(screen.queryByText("Dördüncü")).toBeNull();
    announce.mockRestore();
  });

  it("runs an action, closes by hand, stays with duration 0 and clears", async () => {
    let toast: ReturnType<typeof useToast> | null = null;
    const undo = jest.fn();
    await withTheme(
      <ToastHub>
        <Trigger onReady={(api) => (toast = api)} />
      </ToastHub>,
      "dark"
    );
    const api = () => toast as unknown as ReturnType<typeof useToast>;
    let id = 0;
    await act(async () => {
      api().success("Silindi.", {
        action: { label: "Geri al", onPress: undo },
      });
      id = api().error("Gönderilemedi.", { duration: 0 });
    });
    await fireEvent.press(screen.getByRole("button", { name: "Geri al" }));
    expect(undo).toHaveBeenCalled();
    expect(screen.queryByText("Silindi.")).toBeNull();
    await act(async () => {
      jest.advanceTimersByTime(10000);
    });
    expect(screen.getByText("Gönderilemedi.")).toBeOnTheScreen();
    await act(async () => api().dismiss(id));
    expect(screen.queryByText("Gönderilemedi.")).toBeNull();
    await act(async () => {
      api().info("Bir");
    });
    await fireEvent.press(screen.getByRole("button", { name: "Kapat" }));
    expect(screen.queryByText("Bir")).toBeNull();
    await act(async () => {
      api().info("İki");
      api().clear();
    });
    expect(screen.queryByText("İki")).toBeNull();
  });

  it("asks for a hub above useToast", async () => {
    const error = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    await expect(withTheme(<Trigger onReady={jest.fn()} />)).rejects.toThrow(
      "useToast() needs a <ToastHub> above it."
    );
    error.mockRestore();
  });
});

describe("ChatBubble", () => {
  it("reads author, text, time and state together", async () => {
    await withTheme(
      <>
        <ChatBubble author="mine" time="09:30" status="read">
          Merhaba
        </ChatBubble>
        <ChatBubble
          author="theirs"
          authorName="Beta Otomotiv"
          time="09:31"
          status="read"
        >
          Buyurun
        </ChatBubble>
        <ChatBubble author="mine" status="failed">
          Tekrar
        </ChatBubble>
        <ChatBubble author="theirs">Yalın</ChatBubble>
      </>
    );
    expect(
      screen.getByLabelText("Siz, Merhaba, 09:30, Okundu")
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText("Beta Otomotiv, Buyurun, 09:31")
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText("Siz, Tekrar, Gönderilemedi")
    ).toBeOnTheScreen();
    expect(screen.getByText("Gönderilemedi")).toBeOnTheScreen();
    expect(flat(screen.getByText("Merhaba").props.style).color).toBe("#ffffff");
  });

  it.each(["sending", "sent", "delivered"] as const)(
    "names the %s state",
    async (status) => {
      await withTheme(
        <ChatBubble author="mine" status={status}>
          Not
        </ChatBubble>,
        "dark"
      );
      expect(
        screen.getByLabelText(/^Siz, Not, (Gönderiliyor|Gönderildi|İletildi)$/)
      ).toBeOnTheScreen();
    }
  );
});

describe("MessageComposer", () => {
  it("sends the trimmed text and keeps send off while empty", async () => {
    const onSubmit = jest.fn();
    const onChange = jest.fn();
    const onAttach = jest.fn();
    const { rerender } = await withTheme(
      <MessageComposer
        value=""
        onChange={onChange}
        onSubmit={onSubmit}
        onAttach={onAttach}
      />
    );
    const send = screen.getByRole("button", { name: "Gönder" });
    expect(send).toBeDisabled();
    await fireEvent.changeText(screen.getByLabelText("Mesaj"), " Selam ");
    expect(onChange).toHaveBeenCalledWith(" Selam ");
    await fireEvent.press(screen.getByRole("button", { name: "Dosya ekle" }));
    expect(onAttach).toHaveBeenCalled();
    await rerender(
      <ThemeProvider>
        <MessageComposer
          value=" Selam "
          onChange={onChange}
          onSubmit={onSubmit}
        />
      </ThemeProvider>
    );
    await fireEvent.press(screen.getByRole("button", { name: "Gönder" }));
    expect(onSubmit).toHaveBeenCalledWith("Selam");
    expect(screen.getByPlaceholderText("Mesaj yazın")).toBeOnTheScreen();
  });

  it("is closed while disabled or busy", async () => {
    await withTheme(
      <>
        <MessageComposer
          value="Selam"
          onChange={jest.fn()}
          onSubmit={jest.fn()}
          onAttach={jest.fn()}
          isDisabled
          placeholder="Konuşma kapandı"
          hasSafeAreaBottom={false}
        />
        <MessageComposer
          value="Selam"
          onChange={jest.fn()}
          onSubmit={jest.fn()}
          isBusy
        />
      </>,
      "dark"
    );
    for (const button of screen.getAllByRole("button", { name: "Gönder" })) {
      expect(button).toBeDisabled();
    }
    expect(screen.getByRole("button", { name: "Dosya ekle" })).toBeDisabled();
    expect(screen.getByPlaceholderText("Konuşma kapandı").props.editable).toBe(
      false
    );
  });
});

describe("Labels and dark theme", () => {
  it("follow LabelsProvider and the dark roles", async () => {
    await render(
      <ThemeProvider scheme="dark">
        <LabelsProvider labels={{ cancel: "İptal", offline: "Offline" }}>
          <OfflineBanner />
          <Dialog
            isOpen
            onClose={jest.fn()}
            title="T"
            primaryAction={{
              label: "Tamamla",
              onPress: jest.fn(),
              variant: "danger",
            }}
          />
          <ListGroup>
            <ListItem title="Karanlık" onPress={jest.fn()} />
          </ListGroup>
        </LabelsProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Offline")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "İptal" })).toBeOnTheScreen();
    expect(flat(screen.getByText("Karanlık").props.style).color).toBe(
      "#f1f3f9"
    );
    expect(NativeText).toBeDefined();
  });
});
