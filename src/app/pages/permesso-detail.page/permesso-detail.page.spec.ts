import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermessoDetailPage } from './permesso-detail.page';

describe('PermessoDetailPage', () => {
  let component: PermessoDetailPage;
  let fixture: ComponentFixture<PermessoDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PermessoDetailPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PermessoDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
