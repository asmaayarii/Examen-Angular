import { Component } from '@angular/core';
import { BookService } from '../../services/book-service';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
})


export class BookList implements OnInit {
  booksList: any[] = [];
  filteredBooks: any[] = [];
constructor(private bookService: BookService) {}

ngOnInit() {
  this.bookService.getBooks().subscribe((data) => {
    this.booksList = data.works;
    this.filteredBooks = this.booksList;
  });
  
}}
