import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import Cafe from "../assets/img/cafe.png";
import Mojito from "../assets/img/mojitoimg.png";
import Portfolio from "../assets/img/portiflio.png";
import Tatanium from "../assets/img/Titanium.png";
import Zentry from "../assets/img/Zebtry.png";
import Vertex from "../assets/img/vertex.png";
import Game from "../assets/img/game.png";

export const Projects = () => {

  // Tab 1 projects
  const tab1Projects = [
    {
      title: "The Daily Grind Café",
      description: "Design & Development",
      imgUrl: Cafe,
      url: "https://xn--daily-grind-caf-pnb.framer.website/",
    },
    {
      title: "Midnight Velvet",
      description: "A Refreshing Digital Experience",
      imgUrl: Mojito,
      url: "https://jaykhan03721.github.io/mojito/",
    },
     {
      title: "Vertex Office",
      description: "Immersive 3D Experience in Motion",
      imgUrl: Vertex,
      url: "https://vertex-peach.vercel.app/",
    },
    {
      title: "Portfolio Website",
      description: "Personal Portfolio Built with React",
      imgUrl: Portfolio,
      url: "https://jaykhan03721.github.io/Portfolio-qtp/",
    },
    {
      title: "Titanium Project",
      description: "3D Website with Interactive Elements",
      imgUrl: Tatanium,
      url: "https://jaykhan03721.github.io/Iphone/",
    },
    {
      title: "Zentry Replica",
      description: "Creative Animated Website",
      imgUrl: Zentry,
      url: "https://jaykhan03721.github.io/Zentry-replica/",
    },
  ];

  // Tab 2 projects (independent)
  const tab2Projects = [
    {
      title: "JS Chronicles",
      description: "Retro Worlds. New Adventures.",
      imgUrl: Game,
      url: "https://jaykhan03721.github.io/pixel/",
    },
   
    // Add more projects here...
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                  <h2>Projects</h2>
                  <p>
                    A showcase of my diverse web development and design projects — each built with different tools and technologies, demonstrating my versatility and ability to bring unique ideas to life.
                  </p>

                  <Tab.Container id="projects-tabs" defaultActiveKey="first">
                    <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center">
                      <Nav.Item>
                        <Nav.Link eventKey="first">Tab 1</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second">Tab 2</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third">Tab 3</Nav.Link>
                      </Nav.Item>
                    </Nav>

                    <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>

                      {/* Tab 1 - All Main Projects */}
                      <Tab.Pane eventKey="first">
                        <Row>
                          {tab1Projects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                          ))}
                        </Row>
                      </Tab.Pane>

                      {/* Tab 2 - JS Game Projects */}
                      <Tab.Pane eventKey="second">
                        <Row>
                          {tab2Projects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                          ))}
                        </Row>
                      </Tab.Pane>

                      {/* Tab 3 - About / Description */}
                      <Tab.Pane eventKey="third">
                        <p>
                          Here you can explore additional works and personal projects. Click on any project to view it live in action.
                        </p>
                      </Tab.Pane>

                    </Tab.Content>
                  </Tab.Container>
                </div>
              }
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="background" />
    </section>
  );
}
