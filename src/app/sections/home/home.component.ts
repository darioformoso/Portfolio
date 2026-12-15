import { Component } from '@angular/core';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

@Component({
  selector: 'home-page',
  templateUrl: 'home.component.html',
  styleUrls: ['home.component.scss'],
})
export class HomeComponent {
  public url =
    'https://docs.google.com/document/d/1tzzcRupg5GkWoQo4VLyOtz05AE2LFvwfI0bSLiabD_I/edit?tab=t.0#heading=h.48l9py4d657g';

  public icons: Array<{ icon: string; link: string }> = [
    {
      icon: 'devicon-github-original',
      link: 'https://github.com/darioformoso',
    },
    {
      icon: 'devicon-linkedin-plain',
      link: 'https://www.linkedin.com/in/dario-formoso/',
    },
  ];

  public skillGroups = [
    {
      title: 'Frameworks',
      skills: [
        { name: 'Angular', image: `${DEVICON}/angular/angular-original.svg` },
        { name: 'React', image: `${DEVICON}/react/react-original.svg` },
      ],
    },
    {
      title: 'Languages',
      skills: [
        { name: 'HTML', image: `${DEVICON}/html5/html5-original.svg` },
        { name: 'CSS', image: `${DEVICON}/css3/css3-original.svg` },
        { name: 'Sass', image: `${DEVICON}/sass/sass-original.svg` },
        { name: 'JavaScript', image: `${DEVICON}/javascript/javascript-original.svg` },
        { name: 'TypeScript', image: `${DEVICON}/typescript/typescript-original.svg` },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Figma', image: `${DEVICON}/figma/figma-original.svg` },
        { name: 'GitHub', image: `${DEVICON}/github/github-original.svg` },
        { name: 'SourceTree', image: `${DEVICON}/sourcetree/sourcetree-original.svg` },
        { name: 'VS Code', image: `${DEVICON}/vscode/vscode-original.svg` },
        { name: 'Postman', image: `${DEVICON}/postman/postman-original.svg` },
      ],
    },
    {
      title: 'Other',
      skills: [
        { name: 'MongoDB', image: `${DEVICON}/mongodb/mongodb-original.svg` },
        { name: 'AWS', image: '' },
        { name: 'Node.js', image: `${DEVICON}/nodejs/nodejs-original-wordmark.svg` },
      ],
    },
  ];

  public onClick(): void {
    window.open(this.url, '_blank');
  }
}
