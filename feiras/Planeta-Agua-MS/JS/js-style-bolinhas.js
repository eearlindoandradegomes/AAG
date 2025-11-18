// ----- BOLINHAS DECORATIVAS DO FUNDO ----- 
class FloatingParticles {
    constructor(options = {}) {
        this.config = {
            particleCount: options.particleCount || 80,
            colors: options.colors || ['#3b82f6', '#60a5fa', '#93c5fd', '#1d4ed8', '#2563eb'],
            minSize: options.minSize || 2,
            maxSize: options.maxSize || 8,
            speed: options.speed || 0.5,
            opacity: options.opacity || 0.8,
            zIndex: options.zIndex || -1
        };
        
        this.particles = [];
        this.animationId = null;
    }

    init() {
        this.createContainer();
        this.createParticles();
        this.animate();
        this.handleResize();
    }

    createContainer() {
        const existing = document.getElementById('floating-particles-container');
        if (existing) {
            existing.remove();
        }

        // Cria container para as partículas
        this.container = document.createElement('div');
        this.container.id = 'floating-particles-container';
        this.container.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: ${this.config.zIndex};
            overflow: hidden;
        `;
        
        document.body.appendChild(this.container);
    }

    createParticles() {
        for (let i = 0; i < this.config.particleCount; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        const size = Math.random() * (this.config.maxSize - this.config.minSize) + this.config.minSize;
        const color = this.config.colors[Math.floor(Math.random() * this.config.colors.length)];
        
        const particleData = {
            element: particle,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * this.config.speed,
            vy: (Math.random() - 0.5) * this.config.speed,
            size: size,
            opacity: Math.random() * this.config.opacity + 0.2
        };

        // Estilos da partícula
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            opacity: ${particleData.opacity};
            transform: translate(${particleData.x}px, ${particleData.y}px);
            box-shadow: 0 0 ${size * 2}px ${color}40;
            transition: transform 0.1s linear;
        `;

        this.container.appendChild(particle);
        this.particles.push(particleData);
    }

    animate() {
        this.particles.forEach(particle => {
            // Atualiza posição
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Rebate nas bordas
            if (particle.x <= 0 || particle.x >= window.innerWidth) {
                particle.vx *= -1;
                particle.x = Math.max(0, Math.min(window.innerWidth, particle.x));
            }
            
            if (particle.y <= 0 || particle.y >= window.innerHeight) {
                particle.vy *= -1;
                particle.y = Math.max(0, Math.min(window.innerHeight, particle.y));
            }

            // Aplica movimento
            particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
            
            // Efeito de pulsação sutil
            const pulse = Math.sin(Date.now() * 0.001 + particle.x * 0.01) * 0.1 + 0.9;
            particle.element.style.opacity = particle.opacity * pulse;
        });

        this.animationId = requestAnimationFrame(() => this.animate());
    }

    handleResize() {
        window.addEventListener('resize', () => {
            // Reposiciona partículas que saíram da tela
            this.particles.forEach(particle => {
                if (particle.x > window.innerWidth) particle.x = window.innerWidth - 10;
                if (particle.y > window.innerHeight) particle.y = window.innerHeight - 10;
            });
        });
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.container) {
            this.container.remove();
        }
        
        this.particles = [];
    }

    // Métodos para controlar as partículas
    pause() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    resume() {
        if (!this.animationId) {
            this.animate();
        }
    }

    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        this.destroy();
        this.init();
    }
}

window.FloatingParticles = {
    instance: null,
    
    init(options = {}) {
        if (this.instance) {
            this.instance.destroy();
        }
        
        this.instance = new FloatingParticles(options);
        this.instance.init();
        
        return this.instance;
    },
    
    destroy() {
        if (this.instance) {
            this.instance.destroy();
            this.instance = null;
        }
    },
    
    pause() {
        if (this.instance) {
            this.instance.pause();
        }
    },
    
    resume() {
        if (this.instance) {
            this.instance.resume();
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const isLoginPage = document.querySelector('.box_principal');
    
    if (isLoginPage) {
        window.FloatingParticles.init({
            particleCount: 60,
            colors: ['#3b82f6', '#60a5fa', '#93c5fd', '#1d4ed8'],
            minSize: 2,
            maxSize: 6,
            speed: 0.3,
            opacity: 0.7,
            zIndex: -1
        });
    } else {
        window.FloatingParticles.init();
    }
});

// Matheus Manja 