import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {

  // დინამიური მონაცემები გვერდისთვის
  public appTitle: string = 'სტუდენტური პორტალის შესახებ';
  public creationYear: number = 2026;

}
