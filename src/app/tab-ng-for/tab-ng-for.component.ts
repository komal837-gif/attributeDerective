import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab-ng-for',
  templateUrl: './tab-ng-for.component.html',
  styleUrls: ['./tab-ng-for.component.scss']
})
export class TabNgForComponent implements OnInit {
  selectedSkills:string = 'html';
  selectedGames:string = 'Minecraft';

 gamesArray = [
  {
    gamesName: "Minecraft",
    content: "Minecraft is a sandbox game where players can explore an open world, gather resources, build structures, and survive against mobs. It encourages creativity, problem-solving, and imagination."
  },
  {
    gamesName: "Fortnite",
    content: "Fortnite is a popular battle royale game where players compete to be the last one standing. It combines shooting mechanics with building structures and offers regular updates, events, and skins."
  },
  {
    gamesName: "Among Us",
    content: "Among Us is a multiplayer party game focused on teamwork and strategy. Players work together to complete tasks while trying to identify the imposters among the crew."
  },
  {
    gamesName: "FIFA",
    content: "FIFA is a football simulation game that allows players to control real-life teams and players. It offers modes like Career Mode, Ultimate Team, and online matches for competitive play."
  }
];

  constructor() { }

  ngOnInit(): void {
  }

  onSkillsChange(skill:string){
    this.selectedSkills = skill
  }

}
