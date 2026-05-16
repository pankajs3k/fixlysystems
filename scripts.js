<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2575.6">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 10.0px Arial; -webkit-text-stroke: #000000}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 10.0px Arial; -webkit-text-stroke: #000000; min-height: 11.0px}
    span.s1 {font-kerning: none}
  </style>
</head>
<body>
<p class="p1"><span class="s1">// Scroll to contact section</span></p>
<p class="p1"><span class="s1">function scrollToContact() {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });</span></p>
<p class="p1"><span class="s1">}</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1">// Handle form submission</span></p>
<p class="p1"><span class="s1">function handleSubmit(event) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>event.preventDefault();</span></p>
<p class="p2"><span class="s1"><span class="Apple-converted-space">    </span></span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>const formData = new FormData(event.target);</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>const name = event.target.querySelector('input[type="text"]').value;</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>const email = event.target.querySelector('input[type="email"]').value;</span></p>
<p class="p2"><span class="s1"><span class="Apple-converted-space">    </span></span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>// Show success message</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>alert(`Thank you, ${name}! We'll contact you at ${email} within 24 hours.`);</span></p>
<p class="p2"><span class="s1"><span class="Apple-converted-space">    </span></span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>// Reset form</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>event.target.reset();</span></p>
<p class="p1"><span class="s1">}</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1">// Add scroll animation</span></p>
<p class="p1"><span class="s1">const observerOptions = {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>threshold: 0.1,</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>rootMargin: '0px 0px -100px 0px'</span></p>
<p class="p1"><span class="s1">};</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1">const observer = new IntersectionObserver(function(entries) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>entries.forEach(entry =&gt; {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>if (entry.isIntersecting) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>entry.target.style.opacity = '1';</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>entry.target.style.transform = 'translateY(0)';</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>}</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>});</span></p>
<p class="p1"><span class="s1">}, observerOptions);</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1">// Observe product cards and feature items</span></p>
<p class="p1"><span class="s1">document.addEventListener('DOMContentLoaded', function() {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>const cards = document.querySelectorAll('.product-card, .feature-item, .gallery-item');</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>cards.forEach(card =&gt; {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>card.style.opacity = '0';</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>card.style.transform = 'translateY(20px)';</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>card.style.transition = 'all 0.6s ease';</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>observer.observe(card);</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>});</span></p>
<p class="p1"><span class="s1">});</span></p>
</body>
</html>
