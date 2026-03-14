import { Component, Inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { task } from '../../core/backend-dtos/task';
import { TaskService } from '../../core/service/task.service';
import { TranslationService } from '../../core/service/translation.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  taskDetails :task[] = [];
  allTasks: task[] = [];

  currentPage: number = 1;
  pageSize: number = 5;

  filters = {
    text: '',
    status: '',
    priority: ''
  };


  constructor(public input : TaskService, public router : Router,
    @Inject(NgxSpinnerService) public spinner: NgxSpinnerService
   ,@Inject(ToastrService) public toastr : ToastrService , 
   public langService: TranslationService
   ){}


goToAdd() {
    this.router.navigate(['/task-form']);
  }

  goToUpdate(id: number | undefined) {
    if (id) this.router.navigate(['/task-form', id]);
  }
   
ngOnInit() {
  this.spinner.show();

  try {
    const res = this.input.getTasks(); 
    
    setTimeout(() => {
      this.allTasks = res;
      this.taskDetails = res;
      this.spinner.hide();
    }, 500);

  } catch (err) {
    this.spinner.hide();
    this.toastr.error('Something Went Wrong');
  }
}
onDelete(id: number | undefined): void {
  if (id) {
    const isConfirmed = confirm("Are you sure you want to delete this task?");
    
    if (isConfirmed) {
      try {
        this.spinner.show(); 
        
        this.input.deleteTask(id);
        
        this.taskDetails = this.taskDetails.filter(t => t.id !== id);
        
        this.spinner.hide();
        this.toastr.success('Task deleted successfully');
        
      } catch (err) {
        this.spinner.hide();
        this.toastr.error('Could not delete the task');
      }
    }
  }
}

onSearch(event: any) {
    const value = event.target.value.toLowerCase();
    
    this.taskDetails = this.allTasks.filter(item => 
      item.title?.toLowerCase().includes(value) || 
      item.description?.toLowerCase().includes(value)
    );
    
    this.currentPage = 1; 
  }


  onFilterChange(event: any, filterType: string) {
    const value = event.target.value.toLowerCase();
    
    if (filterType === 'text') this.filters.text = value;
    if (filterType === 'status') this.filters.status = value;
    if (filterType === 'priority') this.filters.priority = value;

    this.applyFilters();
  }

  applyFilters() {
    this.taskDetails = this.allTasks.filter(item => {
      const matchesText = !this.filters.text || 
                          item.title?.toLowerCase().includes(this.filters.text) || 
                          item.description?.toLowerCase().includes(this.filters.text);
      
      const matchesStatus = !this.filters.status || 
                            item.status?.toLowerCase() === this.filters.status;
      
      const matchesPriority = !this.filters.priority || 
                              item.priority?.toLowerCase() === this.filters.priority;

      return matchesText && matchesStatus && matchesPriority;
    });

    this.currentPage = 1;
  }
}