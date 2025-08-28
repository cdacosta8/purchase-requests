import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { provideMockStore, MockStore } from '@ngrx/store/testing';

import { TasksComponent } from './tasks.component';
import * as Sel from '../state/tasks.selectors';
import { TASKS_FEATURE } from '../state/tasks.reducer';

describe('TasksComponent', () => {
  let fixture: ComponentFixture<TasksComponent>;
  let component: TasksComponent;
  let store: MockStore;

  // Mínimo shape esperado por tus selectors/component
  const initialFeatureState: any = {
    ids: [],
    entities: {},
    users: [],
    search: '',
    statuses: null,
    sortBy: 'updatedAt',
    sortDir: 'desc',
    pageIndex: 0,
    pageSize: 10,
    loading: false,
    error: null
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasksComponent, NoopAnimationsModule],
      providers: [
        provideMockStore({
          initialState: { [TASKS_FEATURE.name]: initialFeatureState } // 👈 clave
        }),
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    // Solo override a selectors MEMOIZADOS (los de tasks.selectors.ts)
    store.overrideSelector(Sel.selectPagedTasks, []);
    store.overrideSelector(Sel.selectTotalAfterFilter, 0);
    store.overrideSelector(Sel.selectPageIndex, 0);
    store.overrideSelector(Sel.selectPageSize, 10);

    fixture = TestBed.createComponent(TasksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});