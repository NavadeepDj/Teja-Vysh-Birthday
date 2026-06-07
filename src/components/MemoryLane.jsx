import React from 'react';
import friendsImg from '../assets/friends.png';
import adventureImg from '../assets/adventure.png';
import laughterImg from '../assets/laughter.png';
import milestonesImg from '../assets/milestones.png';

export default function MemoryLane() {
  const memories = [
    {
      id: 1,
      category: 'Friendship',
      title: 'Shared Memories',
      image: friendsImg,
      desc: 'Double the laughter and double the joy. From late-night tea talks to the endless group chats, every memory shared with both of you is a treasure. We have been through so many ups and downs, but having you two makes every step of the journey beautiful.'
    },
    {
      id: 2,
      category: 'Journey',
      title: 'Adventures & Trips',
      image: adventureImg,
      desc: 'All those weekend getaways, long drives, and sudden plans. Getting lost on the roads, finding the best viewpoints, and taking a million pictures. Here is to many more horizons we will cross together, making memories in every corner!'
    },
    {
      id: 3,
      category: 'Humor',
      title: 'The Inside Jokes',
      image: laughterImg,
      desc: 'The code words only we understand, the silly memes we share at 2 AM, and the times we laughed so hard our stomachs hurt. You two bring a unique spark of humor that makes life infinitely brighter. Cheers to the infinite laughter!'
    },
    {
      id: 4,
      category: 'Growth',
      title: 'Milestones Reached',
      image: milestonesImg,
      desc: 'Watching both of you grow, hit your targets, and achieve your dreams. From graduations to new jobs and personal breakthroughs, standing by your side as you conquer the world has been an absolute honor. You deserve all the success!'
    }
  ];

  const handleCardClick = (e) => {
    // Trigger confetti from the cursor click position
    const confettiEvent = new CustomEvent('trigger-confetti', {
      detail: { x: e.clientX, y: e.clientY }
    });
    window.dispatchEvent(confettiEvent);
  };

  return (
    <section className="memory-lane-section" id="memories">
      <h2 className="section-title text-gradient">Memory Lane</h2>
      <p className="section-desc">
        A small collection of the beautiful chapters we have written together. Hover over them to feel the magic, and click to throw some confetti!
      </p>
      
      <div className="memories-grid">
        {memories.map((m) => (
          <div 
            key={m.id} 
            className="memory-card glass-panel"
            onClick={handleCardClick}
          >
            <div className="memory-image-container">
              <img src={m.image} alt={m.title} className="memory-img" />
            </div>
            <span className="memory-label">{m.category}</span>
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
