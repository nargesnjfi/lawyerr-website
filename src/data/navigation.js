// src/data/navigation.js
export const navigationItems = [
  {
    name: "خانه",
    type: "scroll",
    target: "home",
  },
  {
    name: "خدمات",
    type: "dropdown",
    children: [
      { name: "حقوق کیفری", type: "scroll", target: "services" },
      { name: "حقوق کار و تأمین اجتماعی", type: "scroll", target: "services" },
      { name: "حقوق تجاری", type: "scroll", target: "services" },
      { name: "حقوق خانواده", type: "scroll", target: "services" },
      { name: "حقوق ملکی", type: "scroll", target: "services" },
    ],
  },
  {
    name: "مقالات حقوقی",
    type: "route",
    target: "/blogs",
  },
  {
    name: "تماس با ما",
    type: "scroll",
    target: "contact",
  },
];
