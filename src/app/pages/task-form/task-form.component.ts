import { Component, Inject } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../core/service/task.service';
import { task } from '../../core/backend-dtos/task';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { TranslationService } from '../../core/service/translation.service';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, 
    FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  taskId : number =0;
 taskDetails : task = new task();
 constructor(public input : TaskService, public router : Router ,
   public route : ActivatedRoute , @Inject(NgxSpinnerService) public spinner: NgxSpinnerService
   ,@Inject(ToastrService) public toastr : ToastrService , public langService: TranslationService){}



    isEditMode: boolean = false;

onSubmit(): void {
  if (!this.taskDetails.title) {
    this.toastr.warning('Title is required');
    return;
  }

  if (!this.taskDetails.description) {
    this.toastr.warning('Description is required');
    return;
  }

  if (!this.taskDetails.priority) {
    this.toastr.warning('Priority is required');
    return;
  }

  if (!this.taskDetails.status) {
    this.toastr.warning('Status is required');
    return;
  }

  try {

    this.spinner.show();

    this.input.saveTask(this.taskDetails);

    this.spinner.hide();
  setTimeout(() => {
    this.spinner.hide();
    this.toastr.success(this.langService.labels.saveSuccess);
    this.router.navigate(['/task-list']);
  }, 1000);

  } catch (err) {

    this.spinner.hide();
    this.toastr.error('Something went wrong');
  }
}
cancel() {
    this.router.navigate(['/task-list']);
  }



ngOnInit() {
  this.route.paramMap.subscribe((params: ParamMap) => {
    let paramId = params.get('id'); 
    
    if (paramId != null) {
      this.taskId = parseInt(paramId);
      this.isEditMode = true; 
      
      const existingTask = this.input.getTaskById(this.taskId);
      if (existingTask) {
        this.taskDetails = { ...existingTask }; 
      }
    }
  });
}


onDelete(id: number | undefined): void {
  if (id) {
    const isConfirmed = confirm("Are you sure you want to delete this task?");
    
    if (isConfirmed) {
      this.input.deleteTask(id);
      this.toastr.success('Task removed');
    }
  }
}}
