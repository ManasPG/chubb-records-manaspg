import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth';
import { TicketPriority, TicketService } from '../ticket.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css'
})
export class Tickets {
  readonly auth = inject(AuthService);
  readonly tickets = inject(TicketService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly priority = signal<'All' | TicketPriority>('All');

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      const value = params.get('priority');
      this.priority.set(value === 'Low' || value === 'Medium' || value === 'High' ? value : 'All');
    });
  }

  setPriority(priority: 'All' | TicketPriority): void {
    this.priority.set(priority);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { priority: priority === 'All' ? null : priority },
      queryParamsHandling: 'merge'
    });
  }

  readonly filteredTickets = computed(() => {
    const selected = this.priority();
    const all = this.tickets.tickets();
    return selected === 'All' ? all : all.filter(ticket => ticket.priority === selected);
  });
}
