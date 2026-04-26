const message = `Happy Birthday, my love ❤️

Reading your message again today… I honestly feel like the luckiest person alive. The way you see me, understand me, and love me—it’s something I never imagined I would have in my life. You didn’t just come into my life, you became my peace, my strength, and my home.

From being strangers to becoming this… I agree, it was never perfect. We’ve had our fights, our misunderstandings, our moments where things felt difficult—but the most beautiful part is, we never gave up on each other. We always chose “us,” and that means everything to me.

You say you love my smile, but the truth is—you are the reason behind it. You make my worst days better without even trying. The way you care, the way you stay, the way you love me… it’s something I’ll always protect.

On your birthday, I just want to tell you something—I’ll always stand by you. In your happiest moments, I’ll celebrate you. In your hardest times, I’ll hold you. I’ll remind you every single day how special and irreplaceable you are.

I want all those dreams you talked about… the mountains, the sea, the quiet moments, the endless laughter—I want all of it with you, always.

You are not just my favorite person… you are my forever ❤️

Mazi Sonuli

Mazi Pillu

Mazi Ladubai

My Baby My Bachchha

Love you So Much

Happy Birthday, Bachha 🥰✨`;

let i = 0;
function typeEffect() {
    if (i < message.length) {
        document.getElementById("type-text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeEffect, 25);
    }
}

typeEffect();