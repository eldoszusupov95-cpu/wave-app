import { Post } from "../models/Post";

export const posts = [
  new Post({
    id: 1,
    category: "React.js",
    title: "React v16.9.0 and the Roadmap Update",
    author: "Dan Abramov",
    authorAvatar: "https://avatars.githubusercontent.com/u/810438?v=4",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
    imageBg: "#00d1f7",
    date: "Aug 8, 2019",
    readTime: "5 min read",
    content: "React v16.9.0 includes several new features and deprecations as part of the Hooks roadmap. This release also introduces Profiler API for measuring performance, and async act() for testing."
  }),
  new Post({
    id: 2,
    category: "JavaScript",
    title: "Understanding JavaScript Closures",
    author: "Kyle Simpson",
    authorAvatar: "https://avatars.githubusercontent.com/u/150330?v=4",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
    imageBg: "#f7df1e",
    date: "Sep 15, 2023",
    readTime: "7 min read",
    content: "Closures are one of the most powerful features of JavaScript. A closure gives you access to an outer function's scope from an inner function."
  }),
  new Post({
    id: 3,
    category: "CSS",
    title: "Modern CSS Grid Layouts",
    author: "Rachel Andrew",
    authorAvatar: "https://avatars.githubusercontent.com/u/180930?v=4",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
    imageBg: "#264de4",
    date: "Oct 3, 2023",
    readTime: "4 min read",
    content: "CSS Grid Layout is the most powerful layout system available in CSS. It's a 2-dimensional system that can handle both columns and rows."
  }),
  new Post({
    id: 4,
    category: "TypeScript",
    title: "Getting Started with TypeScript in 2024",
    author: "Anders Hejlsberg",
    authorAvatar: "https://avatars.githubusercontent.com/u/7682?v=4",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/1200px-Typescript_logo_2020.svg.png",
    imageBg: "#3178c6",
    date: "Jan 12, 2024",
    readTime: "6 min read",
    content: "TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale."
  }),
];
