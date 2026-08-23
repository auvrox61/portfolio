document.addEventListener('DOMContentLoaded', () => {
    // 1. Tech Reveal Animations using Intersection Observer
    const animElements = document.querySelectorAll('.tech-anim');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animElements.forEach(el => observer.observe(el));

    // Also trigger on load for hero text if we add tech-anim to it
    const heroContent = document.querySelectorAll('.hero-content > p, .hero-content > div');
    heroContent.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.6s cubic-bezier(0.25, 1, 0.5, 1) ${index * 0.1}s`;
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100);
    });

    // 2. Neon Spider Web Canvas Effect
    const canvas = document.getElementById('network-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: -9999, y: -9999 };

        function initCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            particles = [];
            
            // Adjust particle count based on screen size
            const particleCount = Math.floor((width * height) / 18000); 
            
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.8, // subtle movement
                    vy: (Math.random() - 0.5) * 0.8,
                    radius: Math.random() * 1.5 + 0.5
                });
            }
        }

        function drawWeb() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                // Bounce off edges
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Draw Particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 255, 102, 0.5)';
                ctx.fill();

                // Connect to mouse (the spider web effect)
                const distMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (distMouse < 220) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    // Stroke intensity based on distance
                    ctx.strokeStyle = `rgba(0, 255, 102, ${0.4 * (1 - distMouse / 220)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }

                // Connect to other nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(0, 255, 102, ${0.15 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawWeb);
        }

        window.addEventListener('resize', initCanvas);
        window.addEventListener('mousemove', e => { 
            mouse.x = e.clientX; 
            mouse.y = e.clientY; 
        });
        window.addEventListener('mouseout', () => { 
            mouse.x = -9999; 
            mouse.y = -9999; 
        });

        initCanvas();
        drawWeb();
    }

    // 3. Stable, Slow Cypher Scramble on Hero Name
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
        const fullText = "Khandaker Musabbir Ashad";
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
        heroName.textContent = fullText;
        
        // Stabilize dimensions before animating to prevent layout shift
        const rect = heroName.getBoundingClientRect();
        heroName.style.minWidth = `${rect.width}px`;
        heroName.style.minHeight = `${rect.height}px`;
        heroName.style.display = "inline-block";
        heroName.style.whiteSpace = "pre"; // PREVENTS SPACE COLLAPSING
        
        let iteration = 0;
        
        const scrambleText = () => {
            iteration = 0;
            clearInterval(heroName.interval);
            
            heroName.interval = setInterval(() => {
                heroName.textContent = fullText
                    .split("")
                    .map((char, index) => {
                        if (index < iteration) {
                            return fullText[index];
                        }
                        // CRITICAL: Preserve spaces so words don't merge!
                        if (fullText[index] === " ") return " ";
                        
                        return letters[Math.floor(Math.random() * letters.length)];
                    })
                    .join("");
                
                if (iteration >= fullText.length) {
                    clearInterval(heroName.interval);
                    heroName.style.minWidth = "auto";
                    heroName.style.minHeight = "auto";
                }
                // Very slow deciphering (0.33 chars per frame)
                iteration += 1 / 3; 
            }, 60); 
        };
        
        setTimeout(scrambleText, 400);
        heroName.addEventListener("mouseover", scrambleText);
    }

    // 4. Dijkstra Roadmap Pathfinding Animation
    const nodes = document.querySelectorAll('.graph-node');
    const pathFill = document.getElementById('path-fill');
    const panels = document.querySelectorAll('.panel-content');

    if (nodes.length > 0 && pathFill) {
        nodes.forEach(node => {
            node.addEventListener('mouseenter', () => {
                // Remove active classes
                nodes.forEach(n => n.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                
                // Add active to current
                node.classList.add('active');
                
                // Calculate path animation percentage
                const percent = node.getAttribute('data-percent');
                
                // Animate Dijkstra path (mobile=width, desktop=height)
                if (window.innerWidth <= 768) {
                    pathFill.style.width = `${percent}%`;
                    pathFill.style.height = '100%';
                } else {
                    pathFill.style.height = `${percent}%`;
                    pathFill.style.width = '100%';
                }
                
                // Reveal the terminal data
                const targetId = `panel-${node.getAttribute('data-target')}`;
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
            });
        });
    }

    // 5. Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.right = '20px';
                navLinks.style.background = 'var(--bg-card)';
                navLinks.style.padding = '20px';
                navLinks.style.borderRadius = '12px';
                navLinks.style.border = '1px solid var(--border-light)';
            }
        });
    }
});
