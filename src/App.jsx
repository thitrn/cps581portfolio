import React, { useEffect, useMemo, useState } from "react";

export default function App() {
  const [activeProject, setActiveProject] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  const projects = useMemo(
    () => [
      {
        id: "01",
        title: "Team Dynamic Buttons",
        shortTitle: "Project 1",
        subtitle:
          "Expressive team identity design through playful multimodal interaction",
        accent: "#f08bb4",
        glow: "rgba(240,139,180,0.28)",
        tags: [
          "Identity & Expression",
          "Multimodal Design",
          "Playful Interaction"
        ],
        summary:
          "An interactive personality website where each team member was represented through a custom button, color palette, stickers, and layered sound. The experience was designed to let users learn about the team through playful interaction instead of static explanation.",
        contributions: [
          "Helped shape the idea of using expressive buttons as identity markers rather than simple controls.",
          "Developed the visual direction for a Blossom-inspired pink bow button and helped keep the interface cohesive.",
          "Contributed to representing personality through multiple channels including color, stickers, layout, and sound.",
          "Supported interaction refinement so the system felt approachable, playful, and easy to explore."
        ],
        learned:
          "This project taught me that playful interaction can still communicate strong design ideas. It also showed me that identity is often better experienced through interaction than described with text alone.",
        evidence: [
          "Early personality mapping and palette exploration",
          "Prototype with button-triggered coloring interactions",
          "Final interface with layered sound and sticker customization"
        ],
        reflectionTitle: "Reflection",
        reflectionParagraphs: [
          "Project 1 helped me realize that personality in design is much stronger when people can experience it through interaction instead of only reading about it. At the beginning, I was mainly focused on making the interface look cute, expressive, and visually cohesive. As we developed the project further, I started thinking more carefully about how each design choice communicated personality through action. The button, color palette, stickers, and sound were not just decorative features anymore; together, they became the actual language of the design.",
          "The most important shift for me was understanding that playful interaction can still be conceptually strong. I learned that multimodal design feels much richer when visuals, sound, and user input support the same idea instead of competing with each other. This project became my foundation for the rest of the semester because it taught me to design not only for appearance, but also for the feeling created by interaction."
        ],
        challenge:
          "The main challenge was making the site feel expressive without becoming visually messy or conceptually shallow.",
        tradeoff:
          "I had to balance playful aesthetics with clarity so the interface still felt easy to explore and not overwhelming.",
        gallery: [
          {
            label: "Early sketch",
            src: "/project1-early.png",
            alt: "Early sketch showing personality mapping and color exploration for Project 1"
          },
          {
            label: "Prototype",
            src: "/project1-prototype.png",
            alt: "Prototype screenshot of the Project 1 personality website and coloring interaction"
          },
          {
            label: "Final interface",
            src: "/project1-final.png",
            alt: "Final interface screenshot for Project 1 with polished layout and styling"
          }
        ]
      },
      {
        id: "02",
        title: "Invisible Hands",
        shortTitle: "Project 2",
        subtitle:
          "Shared 3D collaboration with severity-based multimodal guidance",
        accent: "#8f8cff",
        glow: "rgba(143,140,255,0.28)",
        tags: ["Shared Collaboration", "3D Interaction", "Haptics & Audio"],
        summary:
          "A shared expert-novice 3D workspace that used live visual synchronization and graded multimodal feedback. The system focused on helping an expert guide a novice through distinct severity-based cues.",
        contributions: [
          "Helped refine the expert-side interface so the controls and feedback options were clearer and easier to demo.",
          "Contributed to the three-level feedback model: minor, moderate, and major mistake.",
          "Supported the mapping between severity labels, vibration patterns, and sound cues.",
          "Assisted with testing across devices, especially the expert-on-laptop / novice-on-phone workflow."
        ],
        learned:
          "Project 2 shifted my thinking from expression toward communication. I became more focused on whether an interface conveyed meaning clearly during real interaction conditions.",
        evidence: [
          "Early ideation comparing hand tracking, voice, and trackpad-based inputs",
          "Trade-off evaluation around feasibility, clarity, and cognitive load",
          "Refined prototype with clearer expert controls and feedback states"
        ],
        reflectionTitle: "Reflection",
        reflectionParagraphs: [
          "Project 2 marked a clear shift in my design thinking from expression to communication. In Project 1, I was mostly thinking about personality and visual identity, but here I had to focus on whether another person could actually understand and respond to feedback in real time. That made me think much more carefully about interpretability, urgency, and the role of embodied cues. I realized that feedback is not automatically meaningful just because it exists; it has to be intentionally designed so different signals feel distinct and support the task.",
          "The most valuable lesson for me was learning to think in terms of nuance and interaction conditions. Not every mistake should feel equally urgent, and not every signal should use the same intensity. Designing around minor, moderate, and major mistakes pushed me to think more carefully about severity, responsiveness, and collaboration across devices. This project made me more comfortable justifying decisions with trade-offs instead of personal preference, and that became an important part of how I approached Project 3."
        ],
        challenge:
          "The hardest challenge was making the feedback feel clear and differentiated instead of flat or repetitive.",
        tradeoff:
          "I had to balance expressive multimodal feedback with simplicity so the expert and novice roles stayed understandable.",
        gallery: [
          {
            label: "Input ideation",
            src: "/project2-early.png",
            alt: "Early ideation sketches for Project 2 comparing different interaction modes"
          },
          {
            label: "Prototype",
            src: "/project2-prototype.png",
            alt: "Prototype or evaluation screenshot for Project 2 showing comparison and design refinement"
          },
          {
            label: "Refined prototype",
            src: "/project2-final.png",
            alt: "Refined prototype screenshot for Project 2 with clearer expert controls"
          }
        ]
      },
      {
        id: "03",
        title: "Playmat",
        shortTitle: "Project 3",
        subtitle: "Context-aware physical computing for enhaancing the social dining experience",
        accent: "#7fcf8a",
        glow: "rgba(127,207,138,0.28)",
        tags: [
          "Physical Computing",
          "Context-Aware Design",
          "Experience Flow"
        ],
        summary:
          "An augmented placemat system that transformed waiting for food into a social dining activity. The final concept combined a snake game controlled by a tracked green fork, plate-arrival detection, a scoreboard, and themed ambience outputs.",
        contributions: [
          "Contributed to the convergence from broad placemat concepts toward a more focused game-centered dining interaction.",
          "Supported the argument that the placemat should remain an augmented everyday object instead of becoming a disconnected entertainment device.",
          "Helped shape the experiential logic: active engagement while waiting, then a graceful transition once food arrives.",
          "Contributed to presentation, documentation, and explanation of how sensing, gameplay, and ambience worked together."
        ],
        learned:
          "This project best represents my end-of-semester growth because it required connecting interaction design, experience flow, and physical computing within a meaningful everyday context.",
        evidence: [
          "Divergent sketches and storyboard progression",
          "Hardware and gameplay prototype evidence",
          "Mood-selection and closing-screen flow after gameplay ends"
        ],
        reflectionTitle: "Reflection",
        reflectionParagraphs: [
          "Project 3 feels like the strongest representation of my growth because it required me to think beyond a single interface and design for a full real-world experience. Earlier in the semester, I was still approaching design mainly through interaction moments on a screen. In this project, I had to think more carefully about context, transitions, and timing. The system needed to engage people while they were waiting for food, but it also needed to step back once the meal became the main activity. That shift in focus made me think much more maturely about how technology should behave within everyday life.",
          "What I learned most from this project was that a strong interactive system is not only about keeping users engaged, but also about knowing when to reduce friction and support the surrounding experience. The move from gameplay to plate arrival to mood-setting made me think about interaction flow over time instead of isolated features. Compared with my earlier work, this project shows that I became better at connecting design justification, physical computing, and user experience into one coherent concept. It is the project that best reflects the kind of socially aware and context-sensitive design I want to keep developing."
        ],
        challenge:
          "The biggest challenge was designing a system that felt playful and engaging without distracting from the actual dining experience.",
        tradeoff:
          "I had to balance entertainment, sensing, and ambience while keeping the placemat grounded as an augmented everyday object.",
        gallery: [
          {
            label: "Concept sketches",
            src: "/project3-early.png",
            alt: "Early concept sketches and storyboard development for Project 3"
          },
          {
            label: "Hardware setup",
            src: "/project3-hardware.png",
            alt: "Hardware setup showing the breadboard, Arduino, and sensing components for Project 3"
          },
          {
            label: "Snake game",
            src: "/project3-finalgame.png",
            alt: "Gameplay screenshot of the snake game used in Project 3"
          },
          {
            label: "Final UI",
            src: "/project3-final.png",
            alt: "Final user interface screenshot for Project 3 showing the polished theme and interface state"
          }
        ]
      }
    ],
    []
  );

  const values = [
    {
      title: "Design should communicate personality",
      text: "Interfaces should feel authored rather than generic. Color, layout, motion, and sound can all express tone and identity."
    },
    {
      title: "Design should invite participation",
      text: "I value interactions that encourage exploration, experimentation, and shared engagement instead of passive consumption."
    },
    {
      title: "Feedback should be tangible",
      text: "Users should be able to sense what is happening through visual, auditory, or haptic feedback."
    },
    {
      title: "Technology should respect context",
      text: "The strongest systems do not demand attention all the time. They activate when useful and step back when the primary human activity matters more."
    }
  ];

  const growthRows = [
    {
      project: "Project 1",
      strong:
        "Visual identity, expressive interaction, playful multimodality",
      grew: "Learned to communicate personality through interaction rather than explanation alone."
    },
    {
      project: "Project 2",
      strong:
        "Interface clarity, severity-based feedback, collaborative workflow",
      grew: "Became more intentional about communication, urgency, and user interpretation."
    },
    {
      project: "Project 3",
      strong:
        "Context-aware experience design, physical computing, interaction flow over time",
      grew: "Learned to justify designs as situated systems that respond to real activity and transition gracefully."
    }
  ];

  const approaches = [
    "Iterative sketching and storyboarding to explore experience flow before committing to one concept",
    "Interactive prototyping to test whether ideas felt understandable and engaging in practice",
    "Multimodal design using visuals, color, sound, haptics, motion, and physical sensing",
    "Comparison and evaluation of alternatives using trade-offs like feasibility, clarity, cognitive load, and contextual fit"
  ];

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxImage(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const active = projects[activeProject];

  return (
    <>
      <style>{`
        :root{
          --bg: #fbf7f8;
          --surface: rgba(255,255,255,0.78);
          --surface-solid: #ffffff;
          --text: #231f20;
          --muted: #685f63;
          --line: rgba(35,31,32,0.08);
          --pink: #f08bb4;
          --pink-deep: #ce5d8c;
          --shadow: 0 20px 50px rgba(64, 40, 48, 0.10);
          --radius-xl: 28px;
          --radius-lg: 20px;
          --radius-md: 16px;
          --max: 1220px;
        }

        *{ box-sizing:border-box; }
        html{ scroll-behavior:smooth; }
        body{
          margin:0;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at top left, rgba(240,139,180,0.10), transparent 30%),
            radial-gradient(circle at top right, rgba(143,140,255,0.10), transparent 32%),
            radial-gradient(circle at bottom right, rgba(127,207,138,0.10), transparent 32%),
            var(--bg);
          color:var(--text);
        }

        a{ color:inherit; text-decoration:none; }

        .app{
          min-height:100vh;
        }

        .container{
          width:min(var(--max), calc(100% - 32px));
          margin:0 auto;
        }

        .nav{
          position:sticky;
          top:0;
          z-index:50;
          backdrop-filter: blur(18px);
          background:rgba(251,247,248,0.78);
          border-bottom:1px solid var(--line);
        }

        .nav-inner{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:16px;
          min-height:78px;
        }

        .brand{
          display:flex;
          align-items:center;
          gap:14px;
          min-width:0;
        }

        .brand-badge{
          width:48px;
          height:48px;
          border-radius:16px;
          background:
            radial-gradient(circle at 35% 35%, #ffd8e7, #f08bb4 60%, #ce5d8c 100%);
          box-shadow: 0 10px 30px rgba(240,139,180,0.30);
          position:relative;
          flex-shrink:0;
        }

        .brand-badge::before,
        .brand-badge::after{
          content:"";
          position:absolute;
          top:50%;
          width:16px;
          height:18px;
          background:#fff2f7;
          transform:translateY(-50%);
          border-radius:14px 14px 10px 10px;
          opacity:0.95;
        }

        .brand-badge::before{ left:7px; transform:translateY(-50%) rotate(-18deg); }
        .brand-badge::after{ right:7px; transform:translateY(-50%) rotate(18deg); }

        .brand-copy{
          min-width:0;
        }

        .eyebrow{
          display:inline-flex;
          align-items:center;
          gap:8px;
          padding:8px 12px;
          border-radius:999px;
          border:1px solid rgba(240,139,180,0.18);
          background:#fff6fa;
          color:var(--pink-deep);
          font-size:12px;
          font-weight:700;
          letter-spacing:0.08em;
          text-transform:uppercase;
        }

        .brand-copy h1{
          margin:8px 0 0;
          font-size:16px;
          line-height:1.1;
          white-space:nowrap;
          overflow:hidden;
          text-overflow:ellipsis;
        }

        .nav-links{
          display:flex;
          flex-wrap:wrap;
          align-items:center;
          justify-content:flex-end;
          gap:8px;
        }

        .nav-links a{
          padding:10px 14px;
          border-radius:999px;
          color:var(--muted);
          font-size:14px;
          font-weight:600;
          transition:all 0.22s ease;
        }

        .nav-links a:hover{
          background:white;
          color:var(--text);
          box-shadow: 0 8px 22px rgba(0,0,0,0.05);
        }

        .hero{
          padding:42px 0 24px;
        }

        .hero-grid{
          display:grid;
          grid-template-columns: 1.25fr 0.85fr;
          gap:22px;
          align-items:stretch;
        }

        .panel{
          background:var(--surface);
          border:1px solid rgba(255,255,255,0.75);
          box-shadow:var(--shadow);
          border-radius:var(--radius-xl);
          overflow:hidden;
        }

        .hero-main{
          position:relative;
          padding:34px;
          min-height:520px;
          background:
            radial-gradient(circle at top left, rgba(240,139,180,0.12), transparent 34%),
            linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.80));
        }

        .hero-main::after{
          content:"";
          position:absolute;
          inset:auto -80px -100px auto;
          width:260px;
          height:260px;
          border-radius:50%;
          background:radial-gradient(circle, rgba(240,139,180,0.18), transparent 70%);
          pointer-events:none;
        }

        .hero h2{
          margin:18px 0 12px;
          font-size: clamp(38px, 6vw, 78px);
          line-height:0.95;
          letter-spacing:-0.05em;
          color:#000000;
        }

        .hero h2 span{
          display:block;
          color:var(--pink-deep);
        }

        .lead{
          max-width:720px;
          font-size:18px;
          line-height:1.7;
          color:var(--muted);
          margin:0 0 26px;
        }

        .hero-actions{
          display:flex;
          flex-wrap:wrap;
          gap:12px;
          margin:0 0 28px;
        }

        .btn{
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:10px;
          padding:14px 18px;
          border-radius:999px;
          font-weight:700;
          font-size:14px;
          transition:transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }

        .btn:hover{
          transform:translateY(-1px);
        }

        .btn-primary{
          background:linear-gradient(135deg, #f08bb4, #ce5d8c);
          color:white;
          box-shadow:0 14px 28px rgba(206,93,140,0.28);
        }

        .btn-secondary{
          background:white;
          color:var(--text);
          border:1px solid var(--line);
        }

        .stats{
          display:grid;
          grid-template-columns:repeat(3, minmax(0,1fr));
          gap:14px;
        }

        .stat{
          background:white;
          border:1px solid var(--line);
          border-radius:22px;
          padding:18px;
        }

        .stat strong{
          display:block;
          font-size:30px;
          line-height:1;
          margin-bottom:8px;
        }

        .stat span{
          color:var(--muted);
          font-size:14px;
          line-height:1.5;
        }

        .hero-side{
          display:grid;
          grid-template-rows: auto auto 1fr;
          gap:18px;
          padding:18px;
          background:
            radial-gradient(circle at top right, rgba(143,140,255,0.12), transparent 35%),
            linear-gradient(180deg, rgba(255,255,255,0.93), rgba(255,255,255,0.82));
        }

        .mini-card{
          background:white;
          border:1px solid var(--line);
          border-radius:22px;
          padding:18px;
        }

        .mini-card h3{
          margin:0 0 12px;
          font-size:16px;
        }

        .mini-card p{
          margin:0;
          color:var(--muted);
          line-height:1.65;
          font-size:14px;
        }

        .pill-row{
          display:flex;
          flex-wrap:wrap;
          gap:10px;
          margin-top:14px;
        }

        .pill{
          padding:10px 12px;
          border-radius:999px;
          background:#faf6ff;
          color:#6658a8;
          font-weight:700;
          font-size:12px;
          border:1px solid rgba(143,140,255,0.18);
        }

        .arc{
          display:grid;
          gap:12px;
        }

        .arc-step{
          display:grid;
          grid-template-columns:56px 1fr;
          gap:12px;
          align-items:start;
          padding:14px;
          border-radius:20px;
          background:#fff;
          border:1px solid var(--line);
        }

        .arc-step .num{
          width:56px;
          height:56px;
          display:grid;
          place-items:center;
          border-radius:18px;
          font-size:14px;
          font-weight:800;
          color:#fff;
          background:linear-gradient(135deg, #8f8cff, #6d65ff);
          box-shadow:0 10px 20px rgba(109,101,255,0.18);
        }

        .arc-step h4{
          margin:3px 0 6px;
          font-size:15px;
        }

        .arc-step p{
          margin:0;
          color:var(--muted);
          line-height:1.55;
          font-size:13px;
        }

        .section{
          padding:24px 0;
        }

        .section-header{
          display:flex;
          flex-wrap:wrap;
          align-items:end;
          justify-content:space-between;
          gap:16px;
          margin-bottom:18px;
        }

        .section-header h3{
          margin:0;
          font-size: clamp(28px, 4vw, 42px);
          line-height:1;
          letter-spacing:-0.04em;
        }

        .section-header p{
          margin:0;
          max-width:680px;
          color:var(--muted);
          line-height:1.7;
        }

        .values-grid{
          display:grid;
          grid-template-columns:repeat(4, minmax(0,1fr));
          gap:16px;
        }

        .value-card{
          padding:22px;
          background:white;
          border:1px solid var(--line);
          border-radius:24px;
          box-shadow:var(--shadow);
        }

        .value-index{
          width:38px;
          height:38px;
          display:grid;
          place-items:center;
          border-radius:12px;
          background:#fff3f8;
          color:var(--pink-deep);
          font-weight:800;
          margin-bottom:14px;
        }

        .value-card h4{
          margin:0 0 8px;
          font-size:16px;
          line-height:1.3;
        }

        .value-card p{
          margin:0;
          color:var(--muted);
          line-height:1.65;
          font-size:14px;
        }

        .projects-shell{
          display:grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap:18px;
        }

        .project-list{
          padding:18px;
          background:var(--surface);
          border:1px solid rgba(255,255,255,0.75);
          border-radius:var(--radius-xl);
          box-shadow:var(--shadow);
          display:grid;
          gap:12px;
          align-content:start;
        }

        .project-tab{
          width:100%;
          text-align:left;
          background:white;
          border:1px solid var(--line);
          border-radius:24px;
          padding:18px;
          cursor:pointer;
          transition:all 0.22s ease;
        }

        .project-tab:hover{
          transform:translateY(-1px);
          box-shadow:0 10px 24px rgba(0,0,0,0.05);
        }

        .project-tab.active{
          border-color:transparent;
          box-shadow:0 18px 34px var(--glow);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.94)),
            var(--accent);
        }

        .project-tab-top{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:14px;
          margin-bottom:10px;
        }

        .project-no{
          width:44px;
          height:44px;
          display:grid;
          place-items:center;
          border-radius:14px;
          background:#f8f7fb;
          font-weight:800;
          color:#59516c;
          flex-shrink:0;
        }

        .project-tab.active .project-no{
          background:rgba(255,255,255,0.72);
          color:var(--accent);
        }

        .project-tab h4{
          margin:0;
          font-size:18px;
          line-height:1.2;
        }

        .project-tab p{
          margin:0;
          color:var(--muted);
          line-height:1.55;
          font-size:14px;
        }

        .project-tags{
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          margin-top:12px;
        }

        .project-tags span{
          padding:8px 10px;
          border-radius:999px;
          background:#fafafa;
          border:1px solid var(--line);
          color:#5e5660;
          font-size:12px;
          font-weight:700;
        }

        .project-detail{
          position:relative;
          padding:22px;
          background:white;
          border:1px solid var(--line);
          border-radius:var(--radius-xl);
          box-shadow:var(--shadow);
          overflow:hidden;
        }

        .project-detail::before{
          content:"";
          position:absolute;
          inset:0 auto 0 0;
          width:6px;
          background:var(--accent);
        }

        .detail-hero{
          padding:20px 20px 16px 24px;
          border-radius:26px;
          margin-bottom:16px;
          background:
            radial-gradient(circle at top right, var(--glow), transparent 38%),
            linear-gradient(180deg, #fff, #fffafc);
          border:1px solid var(--line);
        }

        .detail-kicker{
          display:inline-flex;
          align-items:center;
          gap:8px;
          padding:8px 12px;
          border-radius:999px;
          background:#fff;
          border:1px solid var(--line);
          font-size:12px;
          font-weight:800;
          text-transform:uppercase;
          letter-spacing:0.08em;
          color:#5b5363;
        }

        .project-detail h4{
          margin:16px 0 8px;
          font-size:34px;
          line-height:1.02;
          letter-spacing:-0.04em;
        }

        .project-detail .subtitle{
          margin:0;
          color:var(--muted);
          font-size:16px;
          line-height:1.7;
          max-width:720px;
        }

        .detail-grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:16px;
        }

        .detail-card{
          background:#fff;
          border:1px solid var(--line);
          border-radius:24px;
          padding:18px;
        }

        .detail-card.full{
          grid-column:1 / -1;
        }

        .detail-card h5{
          margin:0 0 12px;
          font-size:16px;
        }

        .detail-card p{
          margin:0;
          color:var(--muted);
          line-height:1.7;
          font-size:14px;
        }

        .detail-card.highlight{
          background:
            radial-gradient(circle at top right, rgba(240,139,180,0.08), transparent 34%),
            linear-gradient(180deg, #fff, #fffdfd);
        }

        .reflection-stack{
          display:grid;
          gap:14px;
        }

        .reflection-stack p{
          margin:0;
          color:var(--muted);
          line-height:1.8;
          font-size:14px;
        }

        .meta-grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:12px;
        }

        .meta-box{
          border:1px solid var(--line);
          border-radius:20px;
          padding:16px;
          background:#fcfcfd;
        }

        .meta-box .meta-label{
          display:block;
          font-size:12px;
          text-transform:uppercase;
          letter-spacing:0.08em;
          color:#7a7178;
          font-weight:800;
          margin-bottom:8px;
        }

        .meta-box p{
          margin:0;
          color:var(--muted);
          line-height:1.7;
          font-size:14px;
        }

        .gallery-grid{
          display:grid;
          grid-template-columns:repeat(2, minmax(0,1fr));
          gap:16px;
        }

        .gallery-card{
          overflow:hidden;
          border-radius:22px;
          border:1px solid var(--line);
          background:#fff;
        }

        .gallery-button{
          display:block;
          width:100%;
          padding:0;
          border:none;
          background:transparent;
          cursor:pointer;
        }

        .gallery-button:hover .gallery-image{
          transform:scale(1.02);
        }

        .gallery-image{
          width:100%;
          aspect-ratio: 16 / 10;
          object-fit:cover;
          display:block;
          background:#f4f1f3;
          transition:transform 0.2s ease;
        }

        .gallery-info{
          padding:12px 14px 14px;
        }

        .gallery-info span{
          display:block;
          font-size:12px;
          text-transform:uppercase;
          letter-spacing:0.08em;
          color:#7a7178;
          font-weight:800;
          margin-bottom:6px;
        }

        .gallery-info p{
          margin:0;
          color:var(--text);
          line-height:1.45;
          font-size:14px;
          font-weight:700;
        }

        .list{
          display:grid;
          gap:10px;
        }

        .list-item{
          display:grid;
          grid-template-columns:24px 1fr;
          gap:10px;
          align-items:start;
        }

        .dot{
          width:24px;
          height:24px;
          display:grid;
          place-items:center;
          border-radius:999px;
          background:#fff5f9;
          color:var(--pink-deep);
          font-weight:800;
          font-size:12px;
          margin-top:1px;
        }

        .list-item span{
          color:var(--muted);
          line-height:1.6;
          font-size:14px;
        }

        .evidence-grid{
          display:grid;
          grid-template-columns:repeat(3, minmax(0,1fr));
          gap:12px;
        }

        .evidence{
          min-height:155px;
          padding:16px;
          border-radius:22px;
          border:1px dashed rgba(0,0,0,0.10);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.92), rgba(250,250,252,0.92));
          display:flex;
          flex-direction:column;
          justify-content:space-between;
        }

        .evidence-label{
          font-size:12px;
          text-transform:uppercase;
          letter-spacing:0.08em;
          color:#7a7178;
          font-weight:800;
        }

        .evidence p{
          margin:10px 0 0;
          color:var(--text);
          font-weight:700;
          line-height:1.4;
          font-size:15px;
        }

        .growth-card{
          background:white;
          border:1px solid var(--line);
          border-radius:var(--radius-xl);
          box-shadow:var(--shadow);
          overflow:hidden;
        }

        .growth-head{
          padding:22px 22px 10px;
        }

        .growth-head p{
          margin:10px 0 0;
          color:var(--muted);
          line-height:1.7;
        }

        .table-wrap{
          overflow:auto;
          padding:0 18px 18px;
        }

        table{
          width:100%;
          border-collapse:separate;
          border-spacing:0;
          min-width:760px;
        }

        th, td{
          text-align:left;
          vertical-align:top;
          padding:16px;
          border-bottom:1px solid var(--line);
        }

        th{
          font-size:13px;
          text-transform:uppercase;
          letter-spacing:0.08em;
          color:#746d73;
          background:#fff8fb;
        }

        tr:last-child td{
          border-bottom:none;
        }

        td{
          font-size:14px;
          line-height:1.65;
          color:var(--muted);
          background:white;
        }

        td:first-child{
          font-weight:800;
          color:var(--text);
          width:160px;
        }

        .approach-grid{
          display:grid;
          grid-template-columns:repeat(2, minmax(0,1fr));
          gap:16px;
        }

        .approach{
          display:grid;
          grid-template-columns:56px 1fr;
          gap:14px;
          align-items:start;
          padding:18px;
          background:white;
          border:1px solid var(--line);
          border-radius:24px;
          box-shadow:var(--shadow);
        }

        .approach-icon{
          width:56px;
          height:56px;
          border-radius:18px;
          display:grid;
          place-items:center;
          font-size:18px;
          font-weight:900;
          background:#f7f4ff;
          color:#6d65ff;
        }

        .approach p{
          margin:3px 0 0;
          color:var(--muted);
          line-height:1.65;
          font-size:14px;
        }

        .footer-card{
          padding:28px;
          background:
            radial-gradient(circle at top left, rgba(240,139,180,0.10), transparent 34%),
            linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.82));
          border:1px solid rgba(255,255,255,0.75);
          border-radius:var(--radius-xl);
          box-shadow:var(--shadow);
          margin:0 0 36px;
        }

        .footer-card h3{
          margin:0 0 12px;
          font-size: clamp(28px, 4vw, 44px);
          line-height:1;
          letter-spacing:-0.04em;
        }

        .footer-card p{
          margin:0 0 16px;
          max-width:820px;
          color:var(--muted);
          line-height:1.8;
          font-size:15px;
        }

        .credit{
          display:flex;
          flex-wrap:wrap;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          padding-top:14px;
          border-top:1px solid var(--line);
          color:#7a7178;
          font-size:13px;
          font-weight:600;
        }

        .lightbox-overlay{
          position:fixed;
          inset:0;
          background:rgba(20, 16, 18, 0.82);
          display:flex;
          align-items:center;
          justify-content:center;
          padding:24px;
          z-index:999;
        }

        .lightbox-content{
          position:relative;
          width:min(1100px, 100%);
          max-height:90vh;
          overflow:auto;
          background:white;
          border-radius:24px;
          padding:18px;
          box-shadow:0 24px 80px rgba(0,0,0,0.30);
        }

        .lightbox-close{
          position:absolute;
          top:12px;
          right:12px;
          width:42px;
          height:42px;
          border:none;
          border-radius:999px;
          background:#ffffff;
          box-shadow:0 8px 22px rgba(0,0,0,0.12);
          font-size:28px;
          line-height:1;
          cursor:pointer;
        }

        .lightbox-image{
          width:100%;
          max-height:70vh;
          object-fit:contain;
          display:block;
          border-radius:18px;
          background:#f6f3f5;
        }

        .lightbox-caption{
          padding:14px 4px 4px;
        }

        .lightbox-caption strong{
          display:block;
          font-size:16px;
          margin-bottom:8px;
        }

        .lightbox-caption p{
          margin:0;
          color:var(--muted);
          line-height:1.7;
          font-size:14px;
        }

        @media (max-width: 1080px){
          .hero-grid,
          .projects-shell,
          .values-grid,
          .approach-grid,
          .detail-grid,
          .evidence-grid,
          .meta-grid{
            grid-template-columns:1fr;
          }

          .hero-main{
            min-height:auto;
          }

          .stats{
            grid-template-columns:1fr;
          }
        }

        @media (max-width: 760px){
          .container{
            width:min(var(--max), calc(100% - 20px));
          }

          .nav-inner{
            align-items:flex-start;
            padding:14px 0;
          }

          .nav{
            position:relative;
          }

          .nav-inner,
          .brand{
            flex-direction:column;
            align-items:flex-start;
          }

          .nav-links{
            width:100%;
            justify-content:flex-start;
          }

          .hero{
            padding-top:20px;
          }

          .hero-main,
          .hero-side,
          .project-detail,
          .project-list,
          .footer-card{
            padding-left:18px;
            padding-right:18px;
          }

          .hero h2{
            font-size:42px;
          }

          .project-detail h4{
            font-size:28px;
          }

          .gallery-grid{
            grid-template-columns:1fr;
          }
        }
      `}</style>

      <div className="app">
        <nav className="nav">
          <div className="container nav-inner">
            <div className="brand">
              <div className="brand-badge" />
              <div className="brand-copy">
                <div className="eyebrow">CPSC 581 Final Portfolio</div>
                <h1>Thi Truc Ngoc (Crystal) Tran</h1>
              </div>
            </div>

            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#philosophy">Philosophy</a>
              <a href="#projects">Projects</a>
              <a href="#growth">Growth</a>
              <a href="#conclusion">Conclusion</a>
            </div>
          </div>
        </nav>

        <main id="home">
          <section className="hero">
            <div className="container hero-grid">
              <div className="panel hero-main">
                <h2>
                  CPSC 581 Final Portfolio
                  <span>Thi Truc Ngoc Tran</span>
                </h2>

                <p className="lead">
                  This portfolio documents my growth across the semester, from
                  expressive identity design, to collaborative multimodal
                  guidance, to a context-aware physical computing system for
                  social dining. My work consistently explored one question: how
                  can interaction feel more human?
                </p>

                <div className="hero-actions">
                  <a className="btn btn-primary" href="#projects">
                    View Projects
                  </a>
                  <a className="btn btn-secondary" href="#growth">
                    See Growth Across Projects
                  </a>
                </div>

                <div className="stats">
                  <div className="stat">
                    <strong>3</strong>
                    <span>
                      Major course projects showing growth from expression to
                      context-aware design
                    </span>
                  </div>
                  <div className="stat">
                    <strong>4</strong>
                    <span>
                      Core design values guiding my current design philosophy
                    </span>
                  </div>
                  <div className="stat">
                    <strong>1</strong>
                    <span>
                      Semester-long design arc centered on legibility,
                      embodiment, and participation
                    </span>
                  </div>
                </div>
              </div>

              <div className="panel hero-side">
                <div className="mini-card">
                  <h3>Current Design Philosophy</h3>
                  <p>
                    I approach design as a way to make interaction feel legible,
                    expressive, and participatory. By the end of the semester, I
                    became much more intentional about communication,
                    embodiment, and the relationship between an interface and its
                    physical context.
                  </p>
                </div>

                <div className="mini-card">
                  <h3>Semester Keywords</h3>
                  <div className="pill-row">
                    <span className="pill">Multimodal Interaction</span>
                    <span className="pill">Embodied Feedback</span>
                    <span className="pill">Physical Computing</span>
                    <span className="pill">Identity & Expression</span>
                    <span className="pill">Shared Collaboration</span>
                    <span className="pill">Context-Aware Design</span>
                  </div>
                </div>

                <div className="arc">
                  <div className="arc-step">
                    <div className="num">01</div>
                    <div>
                      <h4>Project 1</h4>
                      <p>
                        Emotional expression and playful identity through
                        buttons, color, stickers, and sound.
                      </p>
                    </div>
                  </div>
                  <div className="arc-step">
                    <div className="num">02</div>
                    <div>
                      <h4>Project 2</h4>
                      <p>
                        Clarity, urgency, and embodied collaboration through
                        shared 3D guidance.
                      </p>
                    </div>
                  </div>
                  <div className="arc-step">
                    <div className="num">03</div>
                    <div>
                      <h4>Project 3</h4>
                      <p>
                        Experience flow and physical context through an
                        augmented dining placemat.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="philosophy" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="eyebrow">About Me & Design Philosophy</div>
                  <h3>My current design values</h3>
                </div>
                <p>
                  Across the semester, my design philosophy became grounded in
                  communication, participation, tangible feedback, and respect
                  for context. These values became more refined from Project 1
                  to Project 3.
                </p>
              </div>

              <div className="values-grid">
                {values.map((value, index) => (
                  <article className="value-card" key={value.title}>
                    <div className="value-index">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h4>{value.title}</h4>
                    <p>{value.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="projects" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="eyebrow">Curated Project Evidence</div>
                  <h3>Project highlights</h3>
                </div>
                <p>
                  These group projects show a clear progression from expressive
                  interaction, to collaborative multimodal feedback, to a
                  physical computing system that supports a meaningful everyday
                  experience.
                </p>
              </div>

              <div className="projects-shell">
                <aside className="project-list">
                  {projects.map((project, index) => {
                    const isActive = index === activeProject;
                    return (
                      <button
                        key={project.title}
                        className={`project-tab ${isActive ? "active" : ""}`}
                        style={
                          isActive
                            ? {
                                "--accent": project.accent,
                                "--glow": project.glow
                              }
                            : undefined
                        }
                        onClick={() => setActiveProject(index)}
                      >
                        <div className="project-tab-top">
                          <div>
                            <h4>{project.title}</h4>
                            <p>{project.shortTitle}</p>
                          </div>
                          <div className="project-no">{project.id}</div>
                        </div>
                        <p>{project.subtitle}</p>
                        <div className="project-tags">
                          {project.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </aside>

                <article
                  className="project-detail"
                  style={{
                    "--accent": active.accent,
                    "--glow": active.glow
                  }}
                >
                  <div className="detail-hero">
                    <div className="detail-kicker">{active.shortTitle}</div>
                    <h4>{active.title}</h4>
                    <p className="subtitle">{active.subtitle}</p>
                  </div>

                  <div className="detail-grid">
                    <div className="detail-card full">
                      <h5>Project Summary</h5>
                      <p>{active.summary}</p>
                    </div>

                    <div className="detail-card">
                      <h5>My Contributions</h5>
                      <div className="list">
                        {active.contributions.map((item, i) => (
                          <div className="list-item" key={item}>
                            <div className="dot">{i + 1}</div>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="detail-card">
                      <h5>What I Learned</h5>
                      <p>{active.learned}</p>
                    </div>

                    <div className="detail-card full">
                      <h5>Evidence Highlights</h5>
                      <div className="evidence-grid">
                        {active.evidence.map((item, i) => (
                          <div className="evidence" key={item}>
                            <div className="evidence-label">
                              Evidence {i + 1}
                            </div>
                            <p>{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="detail-card full highlight">
                      <h5>{active.reflectionTitle}</h5>
                      <div className="reflection-stack">
                        {active.reflectionParagraphs.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    <div className="detail-card full">
                      <h5>Design Tensions</h5>
                      <div className="meta-grid">
                        <div className="meta-box">
                          <span className="meta-label">Challenge</span>
                          <p>{active.challenge}</p>
                        </div>
                        <div className="meta-box">
                          <span className="meta-label">Trade-off</span>
                          <p>{active.tradeoff}</p>
                        </div>
                      </div>
                    </div>

                    <div className="detail-card full">
                      <h5>Project Gallery</h5>
                      <div className="gallery-grid">
                        {active.gallery.map((item) => (
                          <figure className="gallery-card" key={item.label}>
                            <button
                              type="button"
                              className="gallery-button"
                              onClick={() => setLightboxImage(item)}
                              aria-label={`Open ${item.label}`}
                            >
                              <img
                                className="gallery-image"
                                src={item.src}
                                alt={item.alt}
                              />
                            </button>

                            <figcaption className="gallery-info">
                              <span>{item.label}</span>
                              <p>{item.alt}</p>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section id="growth" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="eyebrow">Semester Arc</div>
                  <h3>Growth across projects</h3>
                </div>
                <p>
                  Taken together, the three projects show a progression from
                  emotionally expressive interfaces, to clearer collaborative
                  systems, to situated experiences supported by physical
                  computing and context-aware design.
                </p>
              </div>

              <div className="growth-card">
                <div className="growth-head">
                  <p>
                    I moved from designing about identity, to designing for
                    communication, and finally to designing for situated
                    everyday experience. I also became more comfortable
                    justifying design decisions through trade-offs, evaluation
                    criteria, and iteration.
                  </p>
                </div>

                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Project</th>
                        <th>What I Was Strongest At</th>
                        <th>How I Grew</th>
                      </tr>
                    </thead>
                    <tbody>
                      {growthRows.map((row) => (
                        <tr key={row.project}>
                          <td>{row.project}</td>
                          <td>{row.strong}</td>
                          <td>{row.grew}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <div className="eyebrow">Tools & Approaches</div>
                  <h3>How I approached design this semester</h3>
                </div>
                <p>
                  My workflow became more intentional across the semester. I
                  increasingly relied on iteration, evaluation, multimodal
                  prototyping, and experience-driven reasoning.
                </p>
              </div>

              <div className="approach-grid">
                {approaches.map((item, index) => (
                  <div className="approach" key={item}>
                    <div className="approach-icon">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="conclusion" className="section">
            <div className="container">
              <div className="footer-card">
                <div className="eyebrow">Conclusion</div>
                <h3>Where my design thinking is now</h3>
                <p>
                  This portfolio shows my development from designing expressive
                  digital artifacts to designing more complete interactive
                  systems. At the beginning of the semester, I was most
                  comfortable thinking about visual personality and playful
                  aesthetics. By the end, I had become much more intentional
                  about communication, embodied feedback, and the way
                  technology fits into a larger human activity.
                </p>
                <p>
                  Looking across the three projects, I can see a clear
                  progression in how I design and justify my work. Project 1
                  taught me to communicate personality through interaction.
                  Project 2 taught me to think more carefully about clarity,
                  urgency, and multimodal feedback. Project 3 taught me to
                  design for context, transition, and everyday experience.
                  Together, these projects reflect a more mature design
                  perspective than I had at the beginning of the course.
                </p>
                <p>
                  Going forward, I want to continue building designs that are
                  not only functional or visually polished, but also socially
                  aware, embodied, and emotionally legible. I now think more
                  carefully about how interfaces are interpreted, how feedback
                  is felt, and when technology should step forward or step back. Overall, this course helped me move from designing individual interactions to designing more thoughtful systems that respond to people, context, and experience over time.
                </p>
                <p>
                  <strong>Generative AI Use:</strong> I used generative AI tools
                  to help with structure planning and
                  portfolio formatting support. All final content was written, reviewed,
                  edited, and curated by me.
                </p>

                <div className="credit">
                  <span>Thi Truc Ngoc (Crystal) Tran</span>
                  <span>CPSC 581 Final Portfolio</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {lightboxImage && (
        <div
          className="lightbox-overlay"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project image"
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image"
            >
              ×
            </button>

            <img
              className="lightbox-image"
              src={lightboxImage.src}
              alt={lightboxImage.alt}
            />

            <div className="lightbox-caption">
              <strong>{lightboxImage.label}</strong>
              <p>{lightboxImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
