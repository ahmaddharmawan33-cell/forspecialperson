/**
 * Elegant Cyclamen Flower Micro-Interaction
 * JS Engine - Animation Sequencing & State Machine
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const segments = {
    1: document.getElementById('segment-1'),
    2: document.getElementById('segment-2'),
    3: document.getElementById('segment-3'),
    4: document.getElementById('segment-4')
  };

  const ctaButtons = {
    1: document.getElementById('cta-1'),
    2: document.getElementById('cta-2'),
    3: document.getElementById('cta-3')
  };

  const typographyBlock = document.getElementById('typography-1');
  const photoCards = document.querySelectorAll('.photo-card');
  const milestonePoints = document.querySelectorAll('.milestone-point');
  
  const letterSalutation = document.getElementById('letter-salutation');
  const letterLines = document.querySelectorAll('.letter-line');
  const letterSignature = document.getElementById('letter-signature');

  const outroImageWrapper = document.getElementById('outro-image-wrapper');
  const outroDate = document.getElementById('outro-date');
  const outroTitle = document.getElementById('outro-title');
  const outroSubtext = document.getElementById('outro-subtext');
  const resetLink = document.getElementById('reset-link');
  const outroLia = document.getElementById('outro-lia');
  const outroMawan = document.getElementById('outro-mawan');

  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');

  // --- Initialization ---
  initSegment1Image();
  initAudioPlayer();

  // --- Audio Control Logic ---
  function initAudioPlayer() {
    // Attempt autoplay immediately on load
    playAudio();

    // Browser autoplay policy overrides
    enableAudioOnFirstInteraction();

    // Toggle button handler
    musicToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleAudio();
    });
  }

  function playAudio() {
    bgMusic.play().then(() => {
      musicToggle.classList.remove('muted');
      musicToggle.classList.add('playing');
    }).catch((error) => {
      console.log('Autoplay blocked. Awaiting user interaction.', error);
      musicToggle.classList.remove('playing');
      musicToggle.classList.remove('muted');
    });
  }

  function toggleAudio() {
    if (bgMusic.paused) {
      bgMusic.play();
      musicToggle.classList.remove('muted');
      musicToggle.classList.add('playing');
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
      musicToggle.classList.add('muted');
    }
  }

  function enableAudioOnFirstInteraction() {
    const startAudio = () => {
      playAudio();
      interactionEvents.forEach(event => {
        document.removeEventListener(event, startAudio);
        window.removeEventListener(event, startAudio);
        if (document.body) {
          document.body.removeEventListener(event, startAudio);
        }
      });
    };

    const interactionEvents = ['click', 'touchstart', 'keydown'];
    interactionEvents.forEach(event => {
      document.addEventListener(event, startAudio);
      window.addEventListener(event, startAudio);
      if (document.body) {
        document.body.addEventListener(event, startAudio);
      }
    });
  }

  function playAudioDirectly() {
    if (bgMusic.paused) {
      playAudio();
    }
  }

  // --- Event Listeners for Transitions ---
  ctaButtons[1].addEventListener('click', () => {
    playAudioDirectly();
    transitionSegment(1, 2, startSegment2);
  });
  ctaButtons[2].addEventListener('click', () => {
    playAudioDirectly();
    transitionSegment(2, 3, startSegment3);
  });
  ctaButtons[3].addEventListener('click', () => {
    playAudioDirectly();
    transitionSegment(3, 4, startSegment4);
  });
  resetLink.addEventListener('click', (e) => {
    e.preventDefault();
    playAudioDirectly();
    transitionSegment(4, 1, resetToSegment1);
  });

  // ==========================================================================
  // SEGMENT 1: Cyclamen Image Animating-in Logic
  // ==========================================================================

  function initSegment1Image() {
    const img = document.getElementById('cyclamen-image-1');
    if (!img) return;

    // Reset layout animation classes
    img.classList.remove('animating');
    // Force reflow
    void img.offsetWidth;
    // Apply animation
    img.classList.add('animating');

    // Schedule Segment 1 Content Reveal
    setTimeout(() => {
      revealSegment1Content();
    }, 3600); // Overlay slightly early for premium flow
  }

  function revealSegment1Content() {
    typographyBlock.classList.add('visible');

    // Show CTA button shortly after
    setTimeout(() => {
      ctaButtons[1].classList.add('visible');
    }, 800);
  }

  // ==========================================================================
  // SEGMENT 2: WHY WE MEET? — Paper Plane Journey & Photo Strip
  // ==========================================================================

  let currentLegIndex = 0;
  let animationFrameId = null;

  function generateJourneyPaths() {
    const dots = document.querySelectorAll('.milestone-dot');
    const container = document.getElementById('journey-container');
    const svg = document.getElementById('journey-svg');
    if (!dots.length || !container || !svg) return null;

    const containerRect = container.getBoundingClientRect();
    
    // Start coordinate for the plane (top-left of the container)
    const p0 = { x: 0, y: 0 };
    
    const points = [p0];
    dots.forEach(dot => {
      const r = dot.getBoundingClientRect();
      points.push({
        x: r.left - containerRect.left + r.width / 2,
        y: r.top - containerRect.top + r.height / 2
      });
    });

    const isMobile = window.innerWidth < 640;
    
    // We have 5 legs (4 milestones + 1 exit path)
    // Leg 1 to 4: Milestone checkpoints
    for (let i = 0; i < 4; i++) {
      const start = points[i];
      const end = points[i+1];
      const pathEl = document.getElementById(`leg-${i+1}`);
      if (!pathEl) continue;
      
      let d = `M ${start.x} ${start.y}`;
      
      // Highly horizontal and wide swoops for a magnificent flight path!
      const swoopWidths = [240, 320, 350, 280];
      let swoop = swoopWidths[i];
      if (isMobile) {
        swoop = swoop * 0.70; // Scale slightly on mobile but keep it extremely wide!
      }
      const dy = end.y - start.y;
      
      // Control points adjusted with very small dy multipliers (0.12) to make the path extremely flat and horizontal!
      const cp1x = start.x + swoop;
      const cp1y = start.y + dy * 0.12;
      const cp2x = end.x + swoop * 0.85;
      const cp2y = end.y - dy * 0.12;
      
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`;
      pathEl.setAttribute('d', d);
    }
    
    // Leg 5: Exit path (from Dot 4 off-screen)
    const endPoint = points[4];
    const path5 = document.getElementById('leg-5');
    if (path5 && endPoint) {
      // Extremely flat and horizontal exit path as well!
      const exitX = endPoint.x + (isMobile ? 220 : 400);
      const exitY = endPoint.y + 70;
      let d = `M ${endPoint.x} ${endPoint.y}`;
      if (isMobile) {
        d += ` C ${endPoint.x + 80} ${endPoint.y + 20}, ${exitX - 40} ${exitY - 10}, ${exitX} ${exitY}`;
      } else {
        d += ` C ${endPoint.x + 180} ${endPoint.y + 30}, ${exitX - 80} ${exitY - 15}, ${exitX} ${exitY}`;
      }
      path5.setAttribute('d', d);
    }
    
    return points;
  }

  function resetPlanePositionToCurrent() {
    const plane = document.getElementById('paper-plane');
    if (!plane) return;
    
    if (currentLegIndex === 0) {
      const path = document.getElementById('leg-1');
      if (path) {
        const pt = path.getPointAtLength(0);
        plane.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) rotate(0deg)`;
      }
    } else {
      const lastLegIdx = Math.min(currentLegIndex, 5);
      const path = document.getElementById(`leg-${lastLegIdx}`);
      if (path) {
        const len = path.getTotalLength();
        const pt = path.getPointAtLength(len);
        
        const ptPrev = path.getPointAtLength(Math.max(0, len - 1));
        const angle = Math.atan2(pt.y - ptPrev.y, pt.x - ptPrev.x) * 180 / Math.PI;
        
        plane.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) rotate(${angle}deg)`;
      }
    }
  }

  // Handle screen resize smoothly
  let resizeTimeout = null;
  window.addEventListener('resize', () => {
    if (segments[2].classList.contains('active')) {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        generateJourneyPaths();
        resetPlanePositionToCurrent();
      }, 150);
    }
  });

  function startSegment2() {
    // 1. Reset state variables
    currentLegIndex = 0;
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    
    // 2. Hide all milestone points and photo cards
    milestonePoints.forEach(p => p.classList.remove('visible'));
    photoCards.forEach(p => p.classList.remove('visible'));
    
    const plane = document.getElementById('paper-plane');
    if (plane) {
      plane.style.opacity = '0';
    }
    
    ctaButtons[2].classList.remove('visible');

    // 3. Staggered Photo Reveal (pelan-pelan)
    photoCards.forEach((card, index) => {
      setTimeout(() => {
        if (segments[2].classList.contains('active')) {
          card.classList.add('visible');
        }
      }, 1200 + (index * 1500)); // Stagger 1.2s, 2.7s, 4.2s (very soft, slow entrance)
    });

    // 4. Generate dynamic paths & position plane
    setTimeout(() => {
      if (!segments[2].classList.contains('active')) return;
      
      generateJourneyPaths();
      
      const leg1 = document.getElementById('leg-1');
      if (leg1 && plane) {
        const pt = leg1.getPointAtLength(0);
        plane.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) rotate(0deg)`;
        plane.style.opacity = '1';
      }
      
      // 5. Start paper plane flight sequence
      setTimeout(() => {
        if (segments[2].classList.contains('active')) {
          animateNextLeg();
        }
      }, 500); // 500ms brief wait before plane starts flying
    }, 50); // tiny delay to guarantee layout calculations are fully completed by browser
  }

  function animateNextLeg() {
    if (currentLegIndex >= 5) {
      return; // fully finished
    }
    
    const legIdx = currentLegIndex + 1;
    const path = document.getElementById(`leg-${legIdx}`);
    const point = document.getElementById(`point-${legIdx}`); // will be null for leg-5
    const plane = document.getElementById('paper-plane');
    if (!path || !plane) return;
    
    const totalLength = path.getTotalLength();
    let startTime = null;
    
    // Milestones are legs 1-4, exit path is leg 5. Slow, deliberate pace.
    const legDuration = legIdx === 5 ? 2000 : 2800; // 2.8s for story legs, 2s for exit leg
    
    function step(timestamp) {
      if (!segments[2].classList.contains('active')) return;
      
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / legDuration, 1);
      
      // Premium easing: Cubic Ease-in-out for graceful acceleration/deceleration
      const easedProgress = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        
      const currentDist = easedProgress * totalLength;
      const pt = path.getPointAtLength(currentDist);
      
      // Get tangent for rotation
      const tangentDist = Math.min(currentDist + 1, totalLength);
      const pt2 = path.getPointAtLength(tangentDist);
      let angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180 / Math.PI;
      
      plane.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) rotate(${angle}deg)`;
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        // Arrived at checkpoint!
        if (point) {
          point.classList.add('visible'); // slides and fades in slowly over 1.2s in CSS
        }
        
        // Pause durations:
        // Leg 1-3 (checkpoints 1-3): 1800ms
        // Leg 4 (checkpoint 4): 2400ms then flies off-screen
        // Leg 5 (exit): finished, hide plane.
        if (legIdx === 5) {
          plane.style.opacity = '0';
          return;
        }
        
        const pauseDuration = legIdx === 4 ? 2400 : 1800;
        
        setTimeout(() => {
          if (!segments[2].classList.contains('active')) return;
          
          currentLegIndex++;
          if (currentLegIndex < 5) {
            animateNextLeg();
            
            // If starting Leg 5 (flying away), trigger CTA button to fade in slowly
            if (currentLegIndex === 4) {
              setTimeout(() => {
                if (segments[2].classList.contains('active')) {
                  ctaButtons[2].classList.add('visible');
                }
              }, 800); // Trigger CTA 800ms into the off-screen exit flight
            }
          }
        }, pauseDuration);
      }
    }
    
    animationFrameId = requestAnimationFrame(step);
  }

  // ==========================================================================
  // SEGMENT 3: The Letter
  // ==========================================================================

  function startSegment3() {
    // Show Salutation
    setTimeout(() => {
      letterSalutation.classList.add('visible');
    }, 100);

    // Stagger lines
    let baseDelay = 800;
    letterLines.forEach((line, index) => {
      const delay = baseDelay + (index * 600); // 600ms gap for premium rhythm
      setTimeout(() => {
        line.classList.add('animate-in');
      }, delay);

      if (index === letterLines.length - 1) {
        // Last line reveals, trigger signature
        setTimeout(() => {
          revealSegment3Signature();
        }, delay + 400);
      }
    });
  }

  function revealSegment3Signature() {
    letterSignature.classList.add('visible');

    // Reveal CTA 500ms after signature
    setTimeout(() => {
      ctaButtons[3].classList.add('visible');
    }, 700);
  }

  // ==========================================================================
  // SEGMENT 4: Outro
  // ==========================================================================

  function startSegment4() {
    // Image and side profiles fade in first
    setTimeout(() => {
      if (outroLia) outroLia.classList.add('visible');
      if (outroMawan) outroMawan.classList.add('visible');
      outroImageWrapper.classList.add('visible');
    }, 200);

    // Date fades in 600ms later
    setTimeout(() => {
      outroDate.classList.add('visible');
    }, 800);

    // Closing title fades in 400ms after date
    setTimeout(() => {
      outroTitle.classList.add('visible');
    }, 1200);

    // Final subtext fades in 400ms after title
    setTimeout(() => {
      outroSubtext.classList.add('visible');
    }, 1600);

    // Reset link fades in 800ms after subtext
    setTimeout(() => {
      resetLink.classList.add('visible');
    }, 2400);
  }

  // ==========================================================================
  // STATE TRANSITION ENGINE & RESETS
  // ==========================================================================

  function transitionSegment(fromId, toId, onCompleteCallback) {
    const fromEl = segments[fromId];
    const toEl = segments[toId];

    if (!fromEl || !toEl) return;

    // Apply fade-out classes
    fromEl.classList.add('fade-out');

    // Wait for fade-out to complete (400ms)
    setTimeout(() => {
      fromEl.classList.remove('active', 'fade-out');
      
      // Reset scroll to top
      window.scrollTo(0, 0);

      // Mount and trigger fade-in of the next segment
      toEl.classList.add('active');

      if (onCompleteCallback) {
        onCompleteCallback();
      }
    }, 400);
  }

  function resetToSegment1() {
    // 1. Cleanly reset Segment 1 elements
    typographyBlock.classList.remove('visible');
    ctaButtons[1].classList.remove('visible');

    const img1 = document.getElementById('cyclamen-image-1');
    if (img1) {
      img1.classList.remove('animating');
      // Force reflow
      void img1.offsetWidth;
    }

    // 2. Cleanly reset Segment 2 elements
    photoCards.forEach(card => card.classList.remove('visible'));
    milestonePoints.forEach(p => p.classList.remove('visible'));
    ctaButtons[2].classList.remove('visible');

    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    currentLegIndex = 0;

    const plane = document.getElementById('paper-plane');
    if (plane) {
      plane.style.opacity = '0';
      plane.style.transform = 'none';
    }

    // 3. Cleanly reset Segment 3 elements
    letterSalutation.classList.remove('visible');
    letterLines.forEach(line => line.classList.remove('animate-in'));
    letterSignature.classList.remove('visible');
    ctaButtons[3].classList.remove('visible');

    // 4. Cleanly reset Segment 4 elements
    if (outroLia) outroLia.classList.remove('visible');
    if (outroMawan) outroMawan.classList.remove('visible');
    outroImageWrapper.classList.remove('visible');
    outroDate.classList.remove('visible');
    outroTitle.classList.remove('visible');
    outroSubtext.classList.remove('visible');
    resetLink.classList.remove('visible');

    // 5. Run the Cyclamen image animation again
    setTimeout(() => {
      initSegment1Image();
    }, 100);
  }
});
