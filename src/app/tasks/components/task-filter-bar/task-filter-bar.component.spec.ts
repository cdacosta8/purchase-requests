import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { TaskFilterBarComponent } from './task-filter-bar.component';

import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { MatFormFieldHarness } from '@angular/material/form-field/testing';

describe('TaskFilterBarComponent', () => {
  let fixture: ComponentFixture<TaskFilterBarComponent>;
  let component: TaskFilterBarComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFilterBarComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFilterBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('emits searchChange when user types', async () => {
    const spy = spyOn(component.searchChange, 'emit');
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const input = await loader.getHarness(
      MatInputHarness.with({ placeholder: 'Title or requester...' })
    );

    await input.setValue('Design');
    expect(spy).toHaveBeenCalledWith('Design');
  });

  it('emits statusChange when selecting multiple statuses', async () => {
    const spy = spyOn(component.statusChange, 'emit');
    const loader = TestbedHarnessEnvironment.loader(fixture);

    const statusField = await loader.getHarness(
      MatFormFieldHarness.with({ floatingLabelText: 'Status' })
    );
    const statusSelect = (await statusField.getControl(MatSelectHarness))!; // ← non-null

    await statusSelect.open();
    const optPending = (await statusSelect.getOptions({ text: 'Pending' }))[0];
    await optPending.click();
    const optDone = (await statusSelect.getOptions({ text: 'Done' }))[0];
    await optDone.click();

    // Asegura que emitió; y valida el último payload
    expect(spy).toHaveBeenCalled();
    const calls = (spy as jasmine.Spy).calls.allArgs();
    const lastArg = calls[calls.length - 1][0] as string[];
    expect(lastArg).toEqual(['Pending', 'Done']);
  });

  it('emits sortChange when changing sort by and direction', async () => {
    const spy = spyOn(component.sortChange, 'emit');
    const loader = TestbedHarnessEnvironment.loader(fixture);

    // Sort by
    const sortByField = await loader.getHarness(
      MatFormFieldHarness.with({ floatingLabelText: 'Sort by' })
    );
    const sortBySelect = (await sortByField.getControl(MatSelectHarness))!;
    await sortBySelect.open();
    const optTitle = (await sortBySelect.getOptions({ text: 'Title' }))[0];
    await optTitle.click();

    // Direction
    const dirField = await loader.getHarness(
      MatFormFieldHarness.with({ floatingLabelText: 'Direction' })
    );
    const dirSelect = (await dirField.getControl(MatSelectHarness))!;
    await dirSelect.open();
    const optAsc = (await dirSelect.getOptions({ text: 'Asc' }))[0];
    await optAsc.click();

    expect(spy).toHaveBeenCalledWith({ by: 'title', dir: 'asc' });
  });
});