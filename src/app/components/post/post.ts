import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './post.html',
  styleUrl: './post.scss',
})
export class Post {
@Input() image: string = '';
@Input() name: string = '';
@Input() text: string = '';
@Input() timestamp: string = '';
}
