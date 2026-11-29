import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./app.component.html",
})
export class AppComponent {
  displayedMessage = "Hello World";

  displayMessage(message: string): void {
    this.displayedMessage = message;
  }
}
