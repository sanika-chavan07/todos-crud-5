import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { Itodo } from '../shared/models/todos';



@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodos !: Array<Itodo>
  @Output() emitRemoveId = new EventEmitter<string>()
  @Output() emitEditTodo = new EventEmitter<Itodo>()
  constructor(
    private matdialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onTodoRemove(todoId: string) {
    let config = new MatDialogConfig()
    config.width = '400px'
    config.disableClose = true;
    config.data = `Are you sure, you want to remove the Todo with id ${todoId}`

    let matDialogRef = this.matdialog.open(GetConfirmComponent, config)

    matDialogRef.afterClosed()
      .subscribe(getConfirmation => {
        if (getConfirmation === true) {
          this.emitRemoveId.emit(todoId)
        }
      })
  }

  onEdit(editTodo : Itodo){
    this.emitEditTodo.emit(editTodo)
  }




  trackByFunc(index: number, item: Itodo){
    return item.todoId
  }

}