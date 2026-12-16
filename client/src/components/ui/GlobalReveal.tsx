import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Custom safe text splitter that preserves HTML tags (unlike SplitType)
function wrapCharactersInTextNodes(element: HTMLElement) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
  const nodesToReplace: Text[] = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue && node.nodeValue.trim() !== '') {
      nodesToReplace.push(node as Text);
    }
  }

  nodesToReplace.forEach(n => {
    const chars = n.nodeValue!.split('');
    const fragment = document.createDocumentFragment();
    chars.forEach(char => {
      if (char.trim() === '') {
        // Keep spaces as text nodes so word wrapping works naturally
        fragment.appendChild(document.createTextNode(char));
      } else {
        const span = document.createElement('span');
        // Initial state for premium Trident animation
        span.style.opacity = '0';
        span.style.display = 'inline-block';
        span.style.transform = 'translateY(20px) rotateX(40deg)';
        span.style.filter = 'blur(8px)';
        span.style.transformOrigin = 'bottom center';
        span.className = 'reveal-char';
        span.textContent = char;
        fragment.appendChild(span);
      }
    });
    n.parentNode?.replaceChild(fragment, n);
  });
}

export function GlobalReveal({ children, dependencies = [] }: { children: React.ReactNode, dependencies?: any[] }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    
    // Typewriter Text Reveal using custom safe splitter
    const textElements = gsap.utils.toArray("h1, h2, h3, h4, p", container.current) as HTMLElement[];
    
    textElements.forEach((el) => {
      if (el.dataset.split) return;
      el.dataset.split = "true";
      
      // Add perspective to parent for the rotateX effect
      el.style.perspective = "600px";
      
      // Split text nodes safely
      wrapCharactersInTextNodes(el);
      
      const chars = el.querySelectorAll('.reveal-char');
      
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(chars, {
            opacity: 1,
            y: 0,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 0.8,
            stagger: 0.03, // typewriter writing speed
            ease: "power3.out",
            onComplete: () => {
              // Cleanup inline styles for performance
              chars.forEach(char => {
                (char as HTMLElement).style.transform = '';
                (char as HTMLElement).style.filter = '';
              });
            }
          });
        },
      });
    });
    
    // Card Reveal (slide from side)
    const cards = gsap.utils.toArray(".grid > div, .columns-1 > div, .bg-gradient-to-br, .border-gray-100", container.current) as HTMLElement[];
    cards.forEach((card, index) => {
      if ((card as HTMLElement).dataset.cardAnimated) return;
      (card as HTMLElement).dataset.cardAnimated = "true";
      
      const fromX = index % 2 === 0 ? -50 : 50; 
      gsap.fromTo(card,
        { x: fromX, y: 30, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true
          }
        }
      );
    });
  }, { scope: container, dependencies });

  return <div ref={container} className="w-full flex-grow">{children}</div>;
}
