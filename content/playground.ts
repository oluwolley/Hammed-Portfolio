import type { ImageRef } from "./types";

/** Rectangle in the tile's Figma pixel space (x, y, width, height). */
export type TileRect = [x: number, y: number, width: number, height: number];

export type PlaygroundTile = {
  id: string;
  background: string;
  /** Figma frame size; tiles scale proportionally from this */
  size: { width: number; height: number };
  image: ImageRef;
  /** Looping muted clip that fills the tile; `image` is its poster */
  video?: string;
  /** Where the device mockup sits inside the tile. Omit to fill the whole tile. */
  device?: TileRect;
  /** Background-coloured patches from the design that hide mockup edge artifacts */
  patches?: TileRect[];
  /** Spans two grid columns on wider screens */
  wide?: boolean;
};

const TALL = { width: 326, height: 456 };

export const playgroundTiles: PlaygroundTile[] = [
  {
    id: "accounts",
    background: "#FFDCDC",
    size: TALL,
    image: {
      src: "/images/playground/accounts.png",
      alt: "Banking app accounts screen showing a zero balance and an Add money button",
      width: 482,
      height: 1000,
    },
    device: [67.5, 30.5, 191, 395],
    patches: [
      [257, 198, 2, 84],
      [258, 177, 1, 21],
    ],
  },
  {
    id: "qibla",
    background: "#FBFBFA",
    size: TALL,
    image: {
      src: "/images/playground/qibla.png",
      alt: "Qibla compass screen showing the user is facing the Qibla",
      width: 480,
      height: 1000,
    },
    device: [68, 30.5, 190, 395],
    patches: [
      [256, 198, 4, 80],
      [256, 196, 2, 2],
      [257, 175, 1, 21],
    ],
  },
  {
    id: "request",
    background: "#CBC7FF",
    size: TALL,
    image: {
      src: "/images/playground/request.png",
      alt: "Money request screen with an amount, message and Send Request button",
      width: 382,
      height: 790,
    },
    device: [67.5, 30.5, 191, 395],
    patches: [
      [256, 198, 3, 84],
      [257, 172, 3, 22],
      [256, 193, 3, 5],
    ],
  },
  {
    id: "running",
    background: "#E2FFB3",
    size: TALL,
    image: {
      src: "/images/playground/running.png",
      alt: "Running workout tracker screen showing distance and workout details",
      width: 494,
      height: 1000,
    },
    device: [65.5, 30.5, 195, 395],
    patches: [
      [258, 197, 3, 85],
      [259, 176, 2, 20],
      [259, 195, 2, 6],
    ],
  },
  {
    id: "dashboard",
    background: "#FCE6AE",
    size: { width: 676, height: 456 },
    wide: true,
    image: {
      src: "/images/playground/frame-5.webp",
      alt: "Web dashboard on a laptop showing a user's organization memberships",
      width: 2704,
      height: 1824,
    },
  },
  {
    id: "savings-overview",
    background: "#BF4B28",
    size: TALL,
    image: {
      src: "/images/playground/frame-6.webp",
      alt: "Savings app home screen showing the total saved, a savings goal, and a linked guardian account",
      width: 978,
      height: 1368,
    },
  },
  {
    id: "savings-home",
    background: "#B8B3FF",
    size: TALL,
    image: {
      src: "/images/playground/savings-home.jpg",
      alt: "Savings app walkthrough: setting up Auto saver from the home screen",
      width: 652,
      height: 912,
    },
    video: "/videos/playground/savings-home.mp4",
  },
  {
    id: "tern-money-overview",
    background: "#493776",
    size: { width: 676, height: 456 },
    wide: true,
    image: {
      src: "/images/playground/tern-money-overview.webp",
      alt: "Tern personal finance dashboard showing spending charts, transactions, and connected accounts",
      width: 2704,
      height: 1824,
    },
  },
  {
    id: "wayline-shipment-exceptions",
    background: "#E2E6F0",
    size: { width: 676, height: 456 },
    wide: true,
    image: {
      src: "/images/playground/wayline-shipment-exceptions.webp",
      alt: "Wayline shipment exceptions dashboard showing how an operator reviews a postcode mismatch",
      width: 2704,
      height: 1824,
    },
  },
  {
    id: "account-details-profile-settings",
    background: "#D5EAE8",
    size: { width: 676, height: 456 },
    wide: true,
    image: {
      src: "/images/playground/account-details-profile-settings.webp",
      alt: "Mobile banking app mockup showing account details and profile settings side by side",
      width: 2704,
      height: 1824,
    },
  },
  {
    id: "stayward-hotel-booking",
    background: "#E4DED1",
    size: { width: 676, height: 456 },
    wide: true,
    image: {
      src: "/images/playground/stayward-hotel-booking.webp",
      alt: "Stayward hotel booking mockup showing Lisbon search results, filters, and nightly prices",
      width: 2704,
      height: 1824,
    },
  },
  {
    id: "petal-index",
    background: "#D6E3BE",
    size: { width: 676, height: 456 },
    wide: true,
    image: {
      src: "/images/playground/petal-index.webp",
      alt: "Petal Index on a laptop, with a moving lens revealing poppy textures in the Living Colour headline",
      width: 1352,
      height: 912,
    },
    video: "/videos/playground/petal-index.mp4",
  },
  {
    id: "dayrate-send",
    background: "#EFEFEF",
    size: TALL,
    image: {
      src: "/images/playground/dayrate-send.jpg",
      alt: "Dayrate payment animation showing a freelancer entering £183.00 to pay a collaborator for a cover illustration",
      width: 652,
      height: 912,
    },
    video: "/videos/playground/dayrate-send.mp4",
  },
  {
    id: "weekend-away",
    background: "#F9F7F4",
    size: TALL,
    image: {
      src: "/images/playground/weekend-away.jpg",
      alt: "Weekend Away on a phone, cycling through travel cards for Lisbon, Lake Como and Marrakech",
      width: 652,
      height: 912,
    },
    video: "/videos/playground/weekend-away.mp4",
  },
  {
    id: "keepsake",
    background: "#EADFD1",
    size: TALL,
    image: {
      src: "/images/playground/keepsake.jpg",
      alt: "Keepsake photobook preview with five travel photos fanning out around a Paris sunset",
      width: 652,
      height: 912,
    },
    video: "/videos/playground/keepsake.mp4",
  },
];
