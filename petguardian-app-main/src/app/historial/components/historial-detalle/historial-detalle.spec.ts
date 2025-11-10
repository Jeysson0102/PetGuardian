import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistorialDetalleComponent } from './historial-detalle.component';

describe('HistorialDetalleComponent', () => {
  let component: HistorialDetalleComponent;
  let fixture: ComponentFixture<HistorialDetalleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistorialDetalleComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HistorialDetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
