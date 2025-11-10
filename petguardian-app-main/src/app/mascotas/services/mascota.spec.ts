import { TestBed } from '@angular/core/testing';
import { Mascota } from '../models/mascota.model';

describe('Mascota', () => {
  let service: Mascota;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mascota);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
