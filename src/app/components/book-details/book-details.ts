import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css',
})
export class BookDetails {
bookId!: string;
book: any;
constructor(
  private route: ActivatedRoute,
  private bookService: BookService
) {}
ngOnInit() {
  this.bookId = this.route.snapshot.paramMap.get('id')!;
  this.bookService.getBookById(this.bookId).subscribe((data) => {
    this.book = data;
  });
}

}
