import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Post } from './components/post/post';

interface PostElement {
  image: string;
  name: string;
  text: string;
  timestamp: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Post],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  data: Array<PostElement> = [];
  async ngOnInit() {
    this.data = await (await fetch('./assets/data/posts.json')).json();
  }
}