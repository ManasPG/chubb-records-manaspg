import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SearchBar } from '../../shared/search-bar/search-bar';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive,SearchBar],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
}