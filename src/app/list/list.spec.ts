import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import {ListComponent} from './list';

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListComponent ],
      imports: [ FormsModule ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should add a new element to the list', () => {
    component.inputText = 'Test item';
    component.inputToArray();
    expect(component.elements.length).toBe(1);
    expect(component.elements[0]).toBe('Test item');
  });

  it('should remove an element from the list', () => {
    component.elements = ['First item', 'Second item'];
    component.remove(0);
    expect(component.elements.length).toBe(1);
    expect(component.elements[0]).toBe('Second item');
  });
});

