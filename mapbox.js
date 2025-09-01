"use strict";(()=>{$(()=>{mapboxgl.accessToken="pk.eyJ1IjoidGhlbGlzdGluZ3NmYWN0b3J5IiwiYSI6ImNtYzgxdDh0bzBxMXYybXIyYWNvazF5MXUifQ.wO-lZwD7b5WIdRyOW80V6A";let o=new mapboxgl.Map({container:"map",style:"mapbox://styles/mapbox/streets-v12",center:[-.1276,51.5072],zoom:10});[{title:"Modern Apartment",coords:[-.2,51.5],image:"https://via.placeholder.com/300x200",price:"\xA31,250 pcm",link:"/property/modern-apartment"},{title:"Modern Apartment",coords:[-.1,52.5],image:"https://via.placeholder.com/300x200",price:"\xA31,250 pcm",link:"/property/modern-apartment"}].forEach(t=>{let e=document.createElement("div");e.className="marker",e.style.width="32px",e.style.height="40px",e.style.backgroundImage="url(https://docs.mapbox.com/mapbox-gl-js/assets/custom_marker.png)",e.style.backgroundSize="cover",e.style.cursor="pointer";let a=`
    <div style="width:280px;">
      <img src="${t.image}" alt="${t.title}" />
      <h4>${t.title}</h4>
      <p>${t.price}</p>
      <a href="${t.link}" style="color:#007aff; text-decoration:none;">View details</a>
    </div>
  `,r=new mapboxgl.Popup({offset:25}).setHTML(a),p=new mapboxgl.Marker(e).setLngLat(t.coords).setPopup(r).addTo(o)})});})();
