import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-students',
  imports: [FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.scss',
})

export class Students {
isVisible: boolean = true;
  searchCourse: string = '';
  
  //  ახალი ცვლადი სორტირების მიმართულებისთვის
  sortDirection: 'none' | 'asc' | 'desc' = 'none';

  public studentsList: any[] = [
    { name: 'გიორგი', lastName: 'ბერიძე', age: 20, course: 'Angular', photo: 'https://i.pravatar.cc/150?img=11', isActive: true },
    { name: 'ნინო', lastName: 'კაპანაძე', age: 21, course: 'UI/UX', photo: 'https://i.pravatar.cc/150?img=5', isActive: false },
    { name: 'ლუკა', lastName: 'მემანიშვილი', age: 22, course: 'Angular', photo: 'https://i.pravatar.cc/150?img=12', isActive: true },
    { name: 'ანა', lastName: 'გელაშვილი', age: 19, course: 'Python', photo: 'https://i.pravatar.cc/150?img=9', isActive: true },
    { name: 'დავით', lastName: 'კვარაცხელია', age: 23, course: 'React', photo: 'https://i.pravatar.cc/150?img=13', isActive: false },
    { name: 'მარიამ', lastName: 'თოდუა', age: 20, course: 'UI/UX', photo: 'https://i.pravatar.cc/150?img=10', isActive: true },
    { name: 'ალექსანდრე', lastName: 'შენგელია', age: 21, course: 'Angular', photo: 'https://i.pravatar.cc/150?img=14', isActive: true },
    { name: 'თამარ', lastName: 'ნატროშვილი', age: 22, course: 'Python', photo: 'https://i.pravatar.cc/150?img=22', isActive: false },
    { name: 'ირაკლი', lastName: 'მესხი', age: 20, course: 'React', photo: 'https://i.pravatar.cc/150?img=60', isActive: true },
    { name: 'ელენე', lastName: 'მაისურაძე', age: 19, course: 'Angular', photo: 'https://i.pravatar.cc/150?img=26', isActive: true }
  ];

  // ახალი ფუნქცია: ცვლის სორტირების მიმართულებას ყოველ კლიკზე
  toggleSort() {
    if (this.sortDirection === 'none' || this.sortDirection === 'desc') {
      this.sortDirection = 'asc'; // თუ არ იყო ან კლებადობა იყო -> ხდება ზრდადობა
    } else {
      this.sortDirection = 'desc'; // თუ ზრდადობა იყო -> ხდება კლებადობა
    }
  }

  // ჩასწორებული გეთერი: ჯერ ფილტრავს კურსით, მერე ასორტირებს ასაკით
  get filteredStudents(): any[] {
    // 1. ფილტრაციის ნაწილი (უკვე რაც გვქონდა)
    let result = this.studentsList;
    if (this.searchCourse.trim()) {
      result = this.studentsList.filter(student => 
        student.course.toLowerCase().includes(this.searchCourse.toLowerCase().trim())
      );
    }
    
    // 2. 🆕 სორტირების ნაწილი (JavaScript-ის .sort() მეთოდით)
    // [...result]-ს ვიყენებთ იმისთვის, რომ ორიგინალი მასივი არ ავურიოთ
    if (this.sortDirection === 'asc') {
      return [...result].sort((a, b) => a.age - b.age); // ზრდადობით
    } else if (this.sortDirection === 'desc') {
      return [...result].sort((a, b) => b.age - a.age); // კლებადობით
    }

    return result; // თუ 'none'-ია, აბრუნებს უბრალოდ გაფილტრულს
  }

}

