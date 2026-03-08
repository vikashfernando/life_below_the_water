const teamMembers = document.querySelectorAll('.team-member');
const imgContainers = document.querySelectorAll('.img-container');

imgContainers.forEach(container => {
  container.addEventListener('mouseover', () => {
    container.querySelector('img').style.transform = 'scale(1.1)';
  });

  container.addEventListener('mouseout', () => {
    container.querySelector('img').style.transform = 'scale(1)';
  });
});

teamMembers.forEach((member, index) => {
  member.addEventListener('focus', () => {
    const img = member.querySelector('img');
    if (img) img.style.transform = 'scale(1.1)';
  });
  
  member.addEventListener('blur', () => {
    const img = member.querySelector('img');
    if (img) img.style.transform = 'scale(1)';
  });
});

let currentFocusIndex = -1;

window.addEventListener('load', () => {
  if (teamMembers.length > 0) {
    teamMembers[0].focus();
    currentFocusIndex = 0;
  }
});

document.addEventListener('keydown', (e) => {
  if (teamMembers.length === 0) return;
  
  if (currentFocusIndex === -1) {
    currentFocusIndex = 0;
    teamMembers[0].focus();
    return;
  }
  
  let nextIndex = currentFocusIndex;
  
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      nextIndex = (currentFocusIndex + 1) % teamMembers.length;
      break;
      
    case 'ArrowLeft':
    case 'ArrowUp':
      nextIndex = (currentFocusIndex - 1 + teamMembers.length) % teamMembers.length;
      break;
      
    case 'Enter':
      const editorLink = teamMembers[currentFocusIndex].querySelector('.editor-btn');
      if (editorLink) editorLink.click();
      e.preventDefault();
      return;
      
    default:
      return;
  }
  
  if (nextIndex !== currentFocusIndex) {
    teamMembers[nextIndex].focus();
    currentFocusIndex = nextIndex;
    e.preventDefault();
  }
});

document.addEventListener('focusin', (e) => {
  const memberIndex = Array.from(teamMembers).indexOf(e.target);
  if (memberIndex !== -1) {
    currentFocusIndex = memberIndex;
  }
});