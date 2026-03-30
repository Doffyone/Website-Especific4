/*function prision() {
            import Universal.Seconds;
            time = Universal.Second(1);
            y = Universal.Second(10);

            while (I exist) {
            import I;
            time+++;
            if (time >= 10y) {
                time---;
            } else if (time <= 10y) {
                time+++;
            }
        }};*/
/*tran = document.getElementById("tran")
setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 1);} width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed; </style>"
},100);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.93); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},200);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.86); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},300);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.77); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},400);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.69); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},500);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.61); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},600);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.53); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},700);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.45); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},800);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.39); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},900);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.3); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1000);

//////////////////////////////////////////////////////////////////////////////////////

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.26); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1100);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.21); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1200);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.17); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1300);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.14); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1400);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.12); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1500);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.1); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1600);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.09); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1700);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.07); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1800);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0.03); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},1900);

setTimeout(function() {
    tran.innerHTML = "<style> header#tran {background-color: rgba(0, 0, 0, 0); width: 100%; height: 765px; margin: 0; margin-top: -21px; z-index: 10; position: fixed;} </style>"
},2000);

setTimeout(function() {
    tran.remove()
},2100);*/

        /*if (!localStorage.getItem('yourname')) {
            window.location.href = "/Aulas de html/html-css/ibagens/briefolder3/index.html";
        }*/

        const MangaVols = document.getElementById('MangaVols');
        const MangaVolsA = document.getElementById('MangaVolsA');
        const volsec = document.getElementById('volsec')
        const allvols = document.getElementById('allvols')

        allvols.addEventListener('change', function() {
            ValueSelect = this.value

            if (ValueSelect === 'OptionA') {
                MangaVolsA.innerHTML = `<span>
                        <p>Secret Group</p>
                    </span>
                <img src="hxhimage.jpg" alt="">`
                volsec.innerHTML = `<span class="chapters">
                    <a href="indexpage.html?cap=1&p=1">Chapter 1</a>
                </span>
                <span class="chapters">
                    <a href="indexpage.html?cap=2&p=1">Chapter 2</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 3</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 4</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 5</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 6</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 7</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 8</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 9</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 10</a>
                </span>`
            } else if (ValueSelect === 'OptionB') {
                MangaVolsA.innerHTML = `<span>
                        <p>Secret Group</p>
                    </span>
                <img src="Henri colors - Copia.png" alt="">`
                volsec.innerHTML = `<span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 11</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 12</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 13</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 14</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 15</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 16</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 17</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 18</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 19</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 20</a>
                </span>`
            } else if (ValueSelect === 'OptionC') {
                volsec.innerHTML = `<span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 21</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 22</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 23</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 24</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 25</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 26</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 27</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 28</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 29</a>
                </span>
                <span class="chapters">
                    <a href="https://youtu.be/xvFZjo5PgG0?si=dCqTmZJMkEpA0Z0C">Chapter 30</a>
                </span>`
            }
        });

        favicons = [
            'theeyes.png',
            'theeyes.png',
            'theeyesclose.png'
        ]

        let currentIndex = 0;
        const faviconlink = document.getElementById('favicon');

        function changeFavicon() {
            faviconlink.href = favicons[currentIndex];

            currentIndex = (currentIndex + 1) % favicons.length;
        }

        setInterval(changeFavicon, 1000);

        /*let bah = 1

        localStorage.getItem('bah')

        if (window.close()) {
            bah = 2;
        }*/