document.addEventListener('DOMContentLoaded', () => {
    const cards=[
        {
            id:1,
            name:'The Magician',
            img: 'images/themagician.jpg',
            text: 'You have all the tools to succeed. Harness your skills and take action to manifest your desires.',
            desc: 'The Magician is all about potential made real. When this card shows up, it’s your cue to stop manifesting in theory, living in the land of “maybe,” and start creating in the real world. You’ve got what it takes - now take the first step.'
        },
        {
            id:2,
            name:'The High Priestess',
            img: 'images/thehighpriestess.jpg',
            text: 'Listen to your intuition: secrets may be revealed. Trust your inner wisdom to guide you.',
            desc: 'This card whispers, “Shhh … listen.” There’s wisdom beneath the noise, but you’ll miss it if you’re too busy overthinking. The High Priestess invites you to trust your gut, even (especially!) when it doesn’t make logical sense.'
        },
        {
            id:3,
            name:'The Empress',
            img: 'images/theempress.jpg',
            text: 'Focus on creativity, beauty and abundance. Nurture yourself and others to foster growth.',
            desc: 'The Empress doesn’t chase - she attracts. She’s nature’s own goddess energy, reminding you that growth takes time and softness is a strength. Make beautiful things, nurture all the joy you can, and let your inner world bloom.'
        },
        {
            id:4,
            name:'The Emperor',
            img: 'images/theemperor.jpg',
            text:'Bring structure and discipline to your life. Take charge and lead with confidence.',
            desc:'Where the Empress nurtures, The Emperor protects. This card brings structure, boundaries, and the kind of inner authority that says, “I’ve got this.” It’s a reminder that you’re allowed to take up space. Step into your power like you mean it.'
        },
        {
            id:5,
            name:'The Hierophant',
            img: 'images/thehierophant.jpg',
            text:'Follow tradition and seek spiritual guidance. Embrace community and shared values.',
            desc:'The Hierophant brings spiritual mentorship and ancestral knowledge. Sometimes the “old ways” have medicine - ritual, discipline, belief. This card reaches out to ask you, “Whose rules are you following? And do they still fit?”'
        },
        {
            id:6,
            name:'The Lovers',
            img: 'images/thelovers.jpg',
            text:'Make choices from your heart. Embrace love and connection in all forms.',
            desc:'Yes, this card can be about romance. But at its core, The Lovers is about integrity. What values guide your relationships? This card often shows up when you’re at a crossroads. Choose with your whole heart.'
        },
        {
            id:7,
            name:'The Chariot',
            img: 'images/thechariot.jpg',
            text:'Move forward with determination and confidence. Overcome obstacles through willpower.',
            desc:'The Chariot says, “Drive forward, but do it with purpose.” This is not mindless hustle - it’s aligned movement. Steer with both will and wisdom, and don’t let fear ride shotgun.'
        },
        {
            id:8,
            name:'Strength',
            img: 'images/strength.jpg',
            text:'Show compassion and inner courage. Face challenges with grace and resilience.',
            desc:'Don’t let the name fool you. Strength isn’t a model of brute force - it’s a beacon of resilience. Strength reminds you that softness and courage are not opposites. You’ve survived worse. You’ll rise from this, too.'
        },
        {
            id:9,
            name:'The Hermit',
            img: 'images/thehermit.jpg',
            text:'Take time for solitude and reflection. Seek inner wisdom and clarity.',
            desc:'When The Hermit appears, it’s time to retreat - not to escape, but to reflect. Shut the laptop. Ignore the algorithm. Go inward and listen to the voice that’s not shouting. Solitude is sacred.'
        },
        {
            id:10,
            name:'Wheel of Fortune',
            img: 'images/wheeloffortune.jpg',
            text:'Good luck is coming: accept change and embrace new opportunities.',
            desc:'Up, down, back again - The Wheel of Fortune doesn’t promise control, but it does remind you that change is constant. Stay humble in the highs, hopeful in the lows. What goes around grows around.'
        },
        {
            id:11,
            name:'Justice',
            img: 'images/justice.jpg',
            text:'Be honest and seek the truth. Make fair decisions and take responsibility for your actions.',
            desc:'Justice is here to balance the scales. It’s a cosmic audit, asking, “Are your choices matching your values?” See things as they actually are now, and trust that truth has a longer arc than luck.'
        },
        {
            id:12,
            name:'The Hanged Man',
            img: 'images/thehangedman.jpg',
            text:'Let go of control and see things differently. Embrace patience and surrender.',
            desc:'This isn’t punishment - it’s perspective. The Hanged Man invites you to stop forcing answers and consider what you’re missing by rushing. Hanging in there? Perfect. You’re exactly where you need to be.'
        },
        {
            id:13,
            name:'Death',
            img: 'images/death.jpg',
            text:'Embrace transformation: let go of the old to make way for the new.',
            desc:'This card always comes with a disclaimer: it’s not an omen of literal death. Death is about letting go - of ego, patterns, relationships, illusions. It’s the sacred compost phase. Don’t resist the decay. What’s dying is making space for what’s next.'
        },
        {
            id:14,
            name:'Temperance',
            img: 'images/temperance.jpg',
            text:'Find balance and practice patience. Harmonize different aspects of your life.',
            desc:'Temperance is the art of balance - not just between extremes, but within your own contradictions. This card is a reminder that you don’t have to rush or control the outcome. Integrate. Be patient. Sip, don’t chug.'
        },
        {
            id:15,
            name:'The Devil',
            img: 'images/thedevil.jpg',
            text:'Break free from unhealthy attachments. Confront your fears and reclaim your power.',
            desc:'This card exposes illusions: addiction, fear, shame, or patterns you’ve mistaken for personality. The Devil doesn’t trap you - you trap yourself. But hey, now that you see the chains, what are you gonna do about them? It’s a question of freedom … and how much you are willing to claim it.'
        },
        {
            id:16,
            name:'The Tower',
            img: 'images/thetower.jpg',
            text:'Sudden change will bring the truth.',
            desc:'The Tower shows up when the rug is yanked out from under you - not to punish you, but to free you. What’s crashing down was built on shaky ground. Let it crumble. Let it clear. The chaos you’re feeling? That’s the sound of illusions breaking. What comes next will be real.'
        },
        {
            id:17,
            name:'The Star',
            img: 'images/thestar.jpg',
            text:'Have hope and trust the universe. Inspiration and healing are on the horizon.',
            desc:'After the Tower, The Star shines through. This card is all about healing, renewal, and gentle faith. You don’t have to be there yet - just believe that there is a “there” to get to.'
        },
        {
            id:18,
            name:'The Moon',
            img: 'images/themoon.jpg',
            text:'Trust your intuition: things are not what they seem.',
            desc:'The Moon stirs shadows - uncertainty, confusion, dream logic. It’s a call to feel your way forward, not think your way out. There’s wisdom in the fog if you stop trying to turn on the high beams.'
        },
        {
            id:19,
            name:'The Sun',
            img: 'images/thesun.jpg',
            text:'Succes, joy and vitality are coming your way. Embrace positivity and celebrate life.',
            desc:'The Sun is radiant, alive, and totally unbothered by your self-doubt. This card radiates optimism, vitality, and yes, permission to be happy. Bask in it. You deserve this!'
        },
        {
            id:20,
            name:'Judgement',
            img: 'images/judgement.jpg',
            text:'A time for rebirth and inner calling. Reflect on your past and embrace transformation.',
            desc:'Judgement is a cosmic wake-up call. No shame, no fear - just clarity. You’re not being shamed or pressured. You’re receiving an invitation to rise to the occasion of your own growth. Answer the call.'
        },
        {
            id:21,
            name:'The World',
            img: 'images/theworld.jpg',
            text:'You have reached a major milestone. Celebrate your achievements and embrace new beginnings.',
            desc:'The World is your victory lap. It’s integration, completion, and the sense that your hard-earned wisdom is finally clicking into place. Celebrate. Reflect. And then … get ready to begin again.'
        },
        {
            id:22,
            name:'The Fool',
            img: 'images/thefool.jpg',
            text:'Take a leap of faith into the unknown. Embrace new beginnings with an open heart.',
            desc:'The Fool is the original free spirit, unbothered, open-hearted, and standing on the edge of a cliff like it’s a fashion runway. This card says, “Leap first. You’ll figure it out later.” There’s risk, yes, but there’s also magic in not knowing how the story ends. Trust the adventure.'
        }
    ];
    const dayList=document.getElementById('day-input');
    const yearList=document.getElementById('year-input');
    const menubtn=document.getElementById('menu-btn');
    const sidebar=document.getElementById('sidebar-menu');
    const overlay=document.getElementById('overlay');
    const form=document.getElementById('tarot-form');
    const results=document.getElementById('result');
    const cardimg=document.getElementById('card-image');
    const cardname=document.getElementById('card-name');
    const cardtext=document.getElementById('card-text');
    const carddesc=document.getElementById('card-desc');
    const tarotCard=document.getElementById('tarot-card-main');
    const currentYear=new Date().getFullYear();
    for(let i=1;i<=31;i++){ // fill days
        let option=document.createElement('option');
        option.textContent=i;
        option.value=i;
        dayList.appendChild(option);
    }
    for(let i=currentYear;i>=1900;i--){ // fill years
        let option=document.createElement('option');
        option.textContent=i;
        option.value=i;
        yearList.appendChild(option);
    }
    function togglesidebar(){ // open and close sidebar
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        menubtn.classList.toggle('active');
    }
    menubtn.addEventListener('click',togglesidebar);
    overlay.addEventListener('click',togglesidebar);
    form.addEventListener('submit',(e)=>{ 
        e.preventDefault();
        let month=parseInt(document.getElementById('month-input').value);
        let day=parseInt(dayList.value);
        let year=parseInt(yearList.value);
        if(isNaN(month)||isNaN(day)||isNaN(year)){
            alert('Please select month, day, and year first!');
            return;
        }
        let sum=month+day+year;
        while(sum>22){
            let sumstr=sum.toString();
            let newsum=0;
            for(let i=0;i<sumstr.length;i++){
                newsum+=parseInt(sumstr[i]);
            }
            sum=newsum;
        }
        let finalcard=cards.find(card => card.id === sum);

        // updating card info
        cardname.textContent=finalcard.name;
        cardtext.textContent=finalcard.text;
        carddesc.textContent=finalcard.desc;
        cardimg.src=finalcard.img;

        // card animation
        results.classList.remove('hidden');
        results.scrollIntoView({behavior:'smooth'});
        tarotCard.classList.remove('flipped');
        setTimeout(()=>{
            tarotCard.classList.add('flipped');
        },600);
        
        setTimeout(()=>{
            form.submit();
        },20000);
    });
});