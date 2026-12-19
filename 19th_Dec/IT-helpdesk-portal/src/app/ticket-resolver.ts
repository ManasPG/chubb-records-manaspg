import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { delay, map, of } from 'rxjs';
import { TicketService } from './ticket.service';

export const ticketResolver: ResolveFn<any> = (route) => {
  const ticketId = Number(route.paramMap.get('id'));
  if (!Number.isInteger(ticketId)) return of(null).pipe(delay(300));
  return of(inject(TicketService).getTicket(ticketId)).pipe(
    delay(3000),
    map(ticket => ticket ?? null)
  );
};
