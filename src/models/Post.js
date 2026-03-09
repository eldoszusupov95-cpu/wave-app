export class Post {
  constructor({ id, category, title, author, authorAvatar, image, imageBg, date, readTime, content }) {
    this.id = id;
    this.category = category;
    this.title = title;
    this.author = author;
    this.authorAvatar = authorAvatar;
    this.image = image;
    this.imageBg = imageBg;
    this.date = date;
    this.readTime = readTime;
    this.content = content || "";
  }
}
