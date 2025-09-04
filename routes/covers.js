// @ts-check

var express = require('express');
const multer = require('multer');

const innerNodeHost = process.env.innerNode || '';

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './upload')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

const upload = multer({
    storage: storage
})

const getToken = require('./apitoken');


var router = express.Router();
var fs = require('fs');
const {
    default: axios,
} = require('axios');

const {
    registerFont,
    createCanvas,
    loadImage
} = require('canvas');


const handleError = require('./common/handleError');
const getSitePlace = require('./common/getSitePlace');
const slack = require('./common/slack');
const devlog = require('./common/devlog');
const {
    fonts,
    colors
} = require('./store');


fs.readdir('./fonts/static/OpenSans/', function (err, sfiles) {
    sfiles.forEach(f => {
        registerFont('./fonts/static/OpenSans/' + f, {
            family: 'Open sans' + f.replace(/OpenSans-/, '').replace(/\.ttf/, '')
        })
    })
})

fs.readdir('./fonts/proxima/', function (err, sfiles) {
    sfiles.forEach(f => {
        devlog(f)
        registerFont('./fonts/proxima/' + f, {
            family: 'ProximaNova'
        })
    })
})

fs.readdir('./fonts/montserrat/', function (err, sfiles) {
    sfiles.forEach(f => {
        registerFont('./fonts/montserrat/' + f, {
            family: 'Montserrat'
        })
    })
})

fs.readdir('./fonts/playfair/', function (err, sfiles) {
    sfiles.forEach(f => {
        registerFont('./fonts/playfair/' + f, {
            family: 'playfair'
        })
    })
})

registerFont('./fonts/Roboto-Light.ttf', {
    family: 'Roboto'
})

let months = [
    '',
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'ноября',
    'декабря'
]

let months2 = [
    '',
    'январь',
    'февраль',
    'март',
    'апрель',
    'май',
    'июнь',
    'июль',
    'август',
    'сентябрь',
    'ноябрь',
    'декабрь'
]


function roundRect(context, x, y, w, h, r) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + w, y, x + w, y + h, r);
    context.arcTo(x + w, y + h, x, y + h, r);
    context.arcTo(x, y + h, x, y, r);
    context.arcTo(x, y, x + w, y, r);
    context.closePath();
    return context;
}


router.get(`/test`, async (req, res) => {
    try {
        let type = 'welcome';
        const canvas = createCanvas(0, 0)
        const context = canvas.getContext('2d')

        let p = (req.query.img || '').toString()

        let img = await loadImage(p)

        canvas.width = 1500;
        canvas.height = (img.height / img.width) * 1500;
        // canvas.style.letterSpacing = '3px';

        // if (img.width != canvas.width) {
        //     var crossRatio = img.width / canvas.width;
        //     img.width = canvas.width;
        //     img.height = img.height / crossRatio;
        // }
        context.drawImage(img, 0, 0, canvas.width, canvas.height);

        context.font = fonts[type].title;
        context.fillStyle = "white";
        context.textAlign = fonts[type].subta;

        context.fillText((req.query.txt || '').toString(), 750, 750 * (img.height / img.width));

        res.writeHead(
            200, {
                "Content-Type": "image/jpeg",
            }
        );

        res.end(canvas.toBuffer("image/jpeg"));

    } catch (error) {
        res.sendStatus(404)
    }

})

router.get('/menu', (req, res) => {

    let type = 'welcome';
    const canvas = createCanvas(0, 0)
    const context = canvas.getContext('2d')
    canvas.height = 1000;
    canvas.width = 1500;
    // canvas.style.letterSpacing = '3px';



    loadImage(`https://old.restorating.ru/upload/public/layout/cover/menu_rr_og.jpg`).then(img => {

        // if (img.width != canvas.width) {
        //     var crossRatio = img.width / canvas.width;
        //     img.width = canvas.width;
        //     img.height = img.height / crossRatio;
        // }
        context.drawImage(img, 0, 0, canvas.width, canvas.height);



        loadImage((req.query.img || '').toString()).then(img2 => {


            context.drawImage(img2, 913, 561, 1210 - 913, 710 - 561);



            res.writeHead(
                200, {
                    "Content-Type": "image/jpeg",
                }
            );

            res.end(canvas.toBuffer("image/jpeg"));

        })
    })

})

router.get(`/rating/:type`, (req, res) => {
    const canvas = createCanvas(0, 0)
    const context = canvas.getContext('2d')
    canvas.height = 150;
    canvas.width = 560;

    let ratings = {
        'monthly-italian': {
            name: 'monthly-italian',
            city: 'spb',
            color: '#63a556',
            label: 'итальянской кухни'
        },
        'month': {
            name: 'month',
            city: 'spb',
            color: '#60abe2',
            label: 'в Петербурге'
        },
        'month-moscow': {
            name: 'month-moscow',
            city: 'msk',
            color: '#f16a3f',
            label: 'в Москве'
        },
        'monthly-russian': {
            name: 'monthly-russian',
            city: 'spb',
            color: '#f1423f',
            label: 'русской кухни'
        },
    }

    // let random = ratings[Math.floor(Math.random()*ratings.length)]

    let random = ratings[req.params.type]

    context.fillStyle = random.color
    context.fillRect(0, 0, canvas.width, canvas.height)

    loadImage(`https://old.restorating.ru/upload/public/layout/ratings/22/${random.name}.png`).then(logo => {
        context.drawImage(logo, 50, 15, logo.width, logo.height);

        context.fillStyle = 'white';

        context.font = `400 16px Montserrat`;

        context.fillText('Рейтинг', 237, 35);


        context.font = `900 24px "Open sans"`;

        context.fillText('Лучшие рестораны', 237, 70);
        // context.strokeText()
        context.fillText(random.label, 237, 95);

        let underWidth = context.measureText(random.label).width || 20


        context.fillRect(237, 100, underWidth, 3);

        context.font = `400 16px Montserrat`;

        context.fillText(months2[new Date().getMonth()] + ' ' + new Date().getFullYear(), 237, 130);

        res.writeHead(
            200, {
                "Content-Type": "image/jpeg",
            }
        );

        res.end(canvas.toBuffer("image/jpeg"));


    })

})


let logo = loadImage(`https://editorial.restorating.ru/images/chief/moscow22/pics/icons/horLogo.svg`).then(l => l).catch(err => null)
let tint = loadImage(`https://www.restorating.ru/upload/public/layout/cover/tint.png`).then(t => t).catch(err => null)
let star = loadImage(`https://firebasestorage.googleapis.com/v0/b/rr-allweneedtoknow.appspot.com/o/editorial%2Ficons%2Fogomg_podborka.svg?alt=media&token=8a577f07-93b2-4de7-a9e8-07a08f3ef842`).then(t => t).catch(err => null)
let placeMark = loadImage(`https://firebasestorage.googleapis.com/v0/b/rr-allweneedtoknow.appspot.com/o/editorial%2Ficons%2Fogomg_pin.svg?alt=media&token=b8d4affa-3c5c-4dc3-88fb-e47526cf767c`).then(t => t).catch(err => null)
let afishaMatk = loadImage(`https://firebasestorage.googleapis.com/v0/b/rr-allweneedtoknow.appspot.com/o/editorial%2Ficons%2F%D0%A1%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D1%82%D1%8C%2035930.png?alt=media&token=503a8e6d-ecec-4412-968c-2195fba0ede3`).then(t => t).catch(err => null)

router.get('/welcome/:id', (req, res) => {
    let type = 'welcome';
    const canvas = createCanvas(0, 0)
    const context = canvas.getContext('2d')
    canvas.height = fonts[type].height;
    canvas.width = fonts[type].width;
    // canvas.style.letterSpacing = '3px';`
    context.font = fonts[type].title;
    context.fillStyle = "white";
    context.textAlign = fonts[type].ta;

    getToken(req.params.id).then(place => {

        if (!place || typeof place === `string`) return res.sendStatus(404);

        loadImage(place.images[0] ? place.images[0].base_url.replace(/{size}/, 'base-big') : 'https://old.restorating.ru/upload/public/layout/aboutus/rr_mascott_toaster_600_2_avatar.jpg').then(img => {

            // if (img.width != canvas.width) {
            //     var crossRatio = img.width / canvas.width;
            //     img.width = canvas.width;
            //     img.height = img.height / crossRatio;
            // }
            context.drawImage(img, 0, 0, canvas.width, img.height / (img.width / canvas.width));



            loadImage(fonts[type].hover).then(img2 => {

                if (type != 'test') {
                    context.globalCompositeOperation = "multiply";
                }
                context.drawImage(img2, 0, 0, canvas.width, canvas.height);
                context.globalCompositeOperation = "source-over";

                loadImage(`https://editorial.restorating.ru/images/chief/moscow22/pics/icons/horLogo.svg`).then(logo => {
                    context.drawImage(logo, canvas.width / 2 - 100, canvas.height - 50, 200, 200 * .09);
                    context.font = fonts[type].title;

                    context.fillText(place.names.title, +fonts[type].titleSideX, +fonts[type].titleSideY + (30));

                    context.font = fonts[type].subTitle;
                    context.textAlign = fonts[type].subta;
                    context.fillText(`restorating.ru/catalogue/${place.slug}`, fonts[type].subTitleSideX, fonts[type].subTitleSideY);

                    res.writeHead(
                        200, {
                            "Content-Type": "image/jpeg",
                        }
                    );

                    res.end(canvas.toBuffer("image/jpeg"));
                })
            })
        })
    })

})


router.get('/reservation/:id', async (req, res) => {

    try {
        let type = 'reserve';
        const canvas = createCanvas(0, 0)
        const context = canvas.getContext('2d')
        
        canvas.height = fonts[type].height;
        canvas.width = fonts[type].width;
        // canvas.style.letterSpacing = '3px';
        
        context.font = fonts[type].title;
        context.fillStyle = "white";
        context.textAlign = fonts[type].ta;

        let r = await axios.get(process.env.innerNode + '/orders/' + req.params.id, {
            headers: {
                'secret': process.env.orderSecret || '',
                type: req.query.type ? req.query.type.toString() : 'uid'
            }
        })

        let o = r.data;

        let place = await getToken(o.place)

        if (!place || typeof place == `string`) return res.sendStatus(404);

        let img = await loadImage(place.images[0].base_url.replace(/{size}/, 'base-big'));

        context.drawImage(img, 0, 0, canvas.width, img.height / (img.width / canvas.width));

        let img2 = await loadImage(fonts[type].hover);


        if (type != 'test') {
            context.globalCompositeOperation = "multiply";
        }
        context.drawImage(img2, 0, 0, canvas.width, canvas.height);
        context.globalCompositeOperation = "source-over";

        let logo = await loadImage(`https://editorial.restorating.ru/images/chief/moscow22/pics/icons/horLogo.svg`)
        context.drawImage(logo, canvas.width / 2 - 100, canvas.height - 50, 200, 200 * .09);
        
        context.font = fonts[type].title;

        devlog(context.font);
        

        let title = ['Ваш столик', 'в ресторане ' + place.names.title]
        let subTitleText = 'ждет вас ' + new Date(o.date).getDate() + ' ' + months[new Date(o.date).getMonth()] + ', ' + o.time

        title.forEach((line, i) => {
            context.fillText(line.split("").join(String.fromCharCode(8202)).toUpperCase(), +fonts[type].titleSideX, +fonts[type].titleSideY + (30 * i));
        });

        context.font = fonts[type].subTitle;
        context.textAlign = fonts[type].subta;
        context.fillText(subTitleText, fonts[type].subTitleSideX, fonts[type].subTitleSideY);

        res.writeHead(
            200, {
                "Content-Type": "image/jpeg",
            }
        );

        res.end(canvas.toBuffer("image/jpeg"));
    } catch (error) {
        handleError(error, req, res)
    }

})

router.post('/test', (req, res) => {
    res.sendStatus(404);
    slack(`it-reports`, `кто-то пытается достучаться до /cover/test на inner-node. вау`)
})

router.get(`/publications/:city/:type/:slug`, async (req, res) => {

    let canvas = createCanvas(0, 0)
    let context = canvas.getContext('2d')

    let type = req.params.type;

    canvas.height = fonts[type].height;
    canvas.width = fonts[type].width;

    context.font = fonts[type].title;
    context.fillStyle = "white";
    context.textAlign = fonts[type].ta;

    try {
        switch (type) {
            case 'articles': {
                let pub = await axios.get(`https://apiv2.restorating.ru/api/articles/publication/${req.params.slug}/?key=b7815d3bb6347d77c44a3ae57ad9c23b4ce96a78303aae4c4086249d14fb0cd0`)
                let p = pub.data;
                let pic = await loadImage(p.image.original.hd)
                context.drawImage(pic, 0, 0, canvas.width, canvas.height);

                // @ts-ignore
                tint = await Promise.resolve(tint);

                context.globalCompositeOperation = "multiply";
                context.drawImage(tint, 0, 0, canvas.width, canvas.height);

                context.globalCompositeOperation = "source-over";

                let icon = p.icon ? loadImage(p.icon).then(d => d).catch(err => null) : null
                // @ts-ignore
                icon = await Promise.resolve(icon);

                if (icon) {
                    // @ts-ignore
                    let iw = icon.width / (icon.height / (canvas.height * 0.20))
                    context.drawImage(icon, (canvas.width / 2) - (iw / 2), (canvas.height * 0.23), iw, canvas.height * 0.20);
                }
                // @ts-ignore
                logo = await Promise.resolve(logo);

                context.drawImage(logo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                context.font = fonts[type].type

                context.fillText(p.type.name.split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height / 2);

                context.font = fonts[type].title;


                context.fillText(p.title, canvas.width / 2, canvas.height * 0.58);

                const buffer = canvas.toBuffer('image/jpeg')

                res.attachment(p.title + '.jpg');
                res.status(200).send(buffer);

                break;
            }
            case 'bests': {
                let pub = await axios.get(`https://apiv2.restorating.ru/api/bests/publication/${req.params.slug}`)

                let p = pub.data;

                context.fillStyle = p.design.color || "#eac458";

                context.fillRect(0, 0, canvas.width, canvas.height)

                context.fillStyle = 'black'

                let icon = p.icon ? await loadImage(p.icon).then(d => d).catch(err => null) : null

                if (!icon) {
                    icon = null
                } else {
                    let iw = icon.width / (icon.height / (canvas.height * 0.20))
                    context.drawImage(icon, (canvas.width / 2) - (iw / 2), (canvas.height * 0.23), iw, canvas.height * 0.20);
                }

                await logo;

                context.drawImage(logo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                // canvas.style.letterSpacing = '3px';

                context.font = fonts[type].type

                context.fillText(`Подборка редакции`.split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height * 0.49);

                context.font = fonts[type].title;

                // canvas.style.letterSpacing = '0px'

                context.fillText(p.title, canvas.width / 2, canvas.height * 0.58);

                // context.font = fonts[type].subTitle;

                // context.fillText(p.subtitle, canvas.width/2, canvas.height/1.2);

                const buffer = canvas.toBuffer('image/jpeg')

                res.attachment(p.title + '.jpg');
                res.status(200).send(buffer);
                break;
            }
            case 'selection': {
                axios.get(`https://apiv2.restorating.ru/api/bests/users/publication/${req.params.slug}/`).then(pub => {
                    let p = pub.data;

                    context.fillStyle = "#f2f2f2";

                    context.fillRect(0, 0, canvas.width, canvas.height)

                    context.fillStyle = 'black'

                    p.icon = p.author.image_url ? p.author.image_url.original.sd : null

                    let icon = p.icon ? loadImage(p.icon).then(d => d).catch(err => null) : null

                    Promise.resolve(icon).then(icon => {

                        // let iw = icon.width / (icon.height / (canvas.height * 0.20))

                        // context.drawImage(icon, (canvas.width/2)-(iw/2),(canvas.height*0.23), iw, canvas.height*0.20);

                        context.save();


                        // context.save()

                        // context.rotate(90*Math.PI/180)

                        context.translate(canvas.width / 2 - 100, canvas.height / 2 - 300);

                        context.beginPath();
                        context.arc(100, 100, 100, 0, Math.PI * 2, true);
                        context.closePath();
                        context.clip();
                        context.drawImage(icon, 0, 0, 200, 200);
                        context.beginPath();
                        context.arc(0, 0, 100, 0, Math.PI * 2, true);
                        context.clip();
                        context.closePath();
                        context.restore();



                        Promise.resolve(star).then(icon => {

                            context.drawImage(icon, canvas.width / 2, -50, 160, 160);

                            context.drawImage(icon, canvas.width * .1, canvas.height * .1, 160, 160);

                            context.drawImage(icon, canvas.width * .9, canvas.height * .2, 160, 160);

                            context.drawImage(icon, canvas.width * .3, canvas.height * .9, 160, 160);

                            context.drawImage(icon, canvas.width * .7, canvas.height * .6, 160, 160);

                            // context.restore()



                            Promise.resolve(logo).then(logo => {

                                context.drawImage(logo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                                // canvas.style.letterSpacing = '3px';

                                context.font = fonts[type].type

                                context.fillStyle = '#aaaaaa'

                                context.fillText(`Подборка пользователя`.split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height * 0.49);

                                context.fillStyle = 'black'

                                context.fillText((p.author.first_name + ' ' + p.author.last_name).split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height * 0.49 + 50);



                                context.font = fonts[type].title;

                                // canvas.style.letterSpacing = '0px'

                                context.fillText(p.name, canvas.width / 2, canvas.height * 0.58 + 50);

                                // context.font = fonts[type].subTitle;

                                // context.fillText(p.subtitle, canvas.width/2, canvas.height/1.2);

                                const buffer = canvas.toBuffer('image/jpeg')

                                res.attachment(p.title + '.jpg');
                                res.status(200).send(buffer);

                            })


                        })
                    })


                })
                break;
            }
            case 'user': {
                axios.get(`https://apiv2.restorating.ru/api/users/${req.params.slug}/`).then(pub => {
                    let p = pub.data;

                    context.fillStyle = "#f2f2f2";

                    context.fillRect(0, 0, canvas.width, canvas.height)

                    context.fillStyle = 'black'

                    p.icon = p.image_url ? p.image_url.original.sd : null

                    let icon = p.icon ? loadImage(p.icon).then(d => d).catch(err => null) : null

                    Promise.resolve(icon).then(icon => {

                        // let iw = icon.width / (icon.height / (canvas.height * 0.20))

                        // context.drawImage(icon, (canvas.width/2)-(iw/2),(canvas.height*0.23), iw, canvas.height*0.20);

                        context.save();


                        // context.save()

                        // context.rotate(90*Math.PI/180)

                        context.translate(canvas.width / 2 - 100, canvas.height / 2 - 300);

                        context.beginPath();
                        context.arc(100, 100, 100, 0, Math.PI * 2, true);
                        context.closePath();
                        context.clip();
                        context.drawImage(icon, 0, 0, 200, 200);
                        context.beginPath();
                        context.arc(0, 0, 100, 0, Math.PI * 2, true);
                        context.clip();
                        context.closePath();
                        context.restore();



                        Promise.resolve(star).then(icon => {

                            // context.drawImage(icon, canvas.width/2,-50, 160, 160);

                            // context.drawImage(icon, canvas.width*.1, canvas.height*.1, 160, 160);

                            // context.drawImage(icon, canvas.width*.9, canvas.height*.2, 160, 160);

                            // context.drawImage(icon, canvas.width*.3, canvas.height*.9, 160, 160);

                            // context.drawImage(icon, canvas.width*.7, canvas.height*.6, 160, 160);

                            // context.restore()



                            Promise.resolve(logo).then(logo => {

                                context.drawImage(logo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                                // canvas.style.letterSpacing = '3px';

                                context.font = fonts[type].type

                                context.fillStyle = '#aaaaaa'

                                context.fillText(`Пользователь`.split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height * 0.49);

                                context.fillStyle = 'black'

                                context.font = fonts[type].title;

                                context.fillText((p.first_name + ' ' + p.last_name).split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height * 0.49 + 50);





                                // canvas.style.letterSpacing = '0px'

                                // context.fillText(p.name, canvas.width/2, canvas.height*0.58+50);

                                // context.font = fonts[type].subTitle;

                                // context.fillText(p.subtitle, canvas.width/2, canvas.height/1.2);

                                const buffer = canvas.toBuffer('image/jpeg')

                                res.attachment(p.title + '.jpg');
                                res.status(200).send(buffer);

                            })


                        })
                    })


                })
                break;
            }
            case `tgPic`: {
                try {
                    let place = await getSitePlace(req.params.slug);


                    if (!place) return res.sendStatus(404); // ошибка загрузки заведения

                    let pic = null;

                    if (place.image) {
                        pic = await loadImage(place.image.original.hd)
                    }

                    if (pic) {
                        context.drawImage(pic, 0, 0, canvas.width, canvas.height);
                    } else {
                        context.filter = "blur(20px)";
                        let icon = await loadImage(`${innerNodeHost}/images/icons/rr_city_${place.city}.png`)
                        let h = await loadImage(`https://old.restorating.ru/upload/public/layout/cover/tint.png`);
                        context.drawImage(h, 0, 0, canvas.width, canvas.height);
                        context.drawImage(icon, 500, 300, 200, 200);
                    }


                    let hover = await loadImage(`${innerNodeHost}/images/hovers/semi.png`)

                    context.drawImage(hover, 0, 0, canvas.width, canvas.height);

                    context.font = fonts[type].type;

                    if (place.rating && place.rating.average) {

                        context.fillStyle = place.rating.average < 4 ? colors.bad : place.rating.average < 7 ? colors.av : colors.ok;

                        let ratingWidth = context.measureText(place.rating.average.toFixed(1)).width;

                        roundRect(context, 100, 100, ratingWidth + 40, 80, 10).fill()

                        context.fillStyle = "white";

                        context.fillText(place.rating.average.toFixed(1), fonts[type].subTitleSideX + 20, 160);

                    }

                    if (place.bill) {
                        context.textAlign = `right`
                        // context.fillText(cur(place.bill), 1200-fonts[type].subTitleSideX, 160);
                        context.fillText(place.bill + '₽', 1200 - fonts[type].subTitleSideX, 160);
                        context.textAlign = `left`
                    }

                    context.font = fonts[type].subTitle;

                    let parsedSubtitle = (place.subtitle || '').split(` `);
                    let subtitleLine = 1;

                    place.title = ((place.place_type || '') + ' ' + place.title).trim();


                    while (parsedSubtitle.length) {
                        let line = [];
                        while (context.measureText(line.join(' ')).width < canvas.width - (fonts[type].titleSideX * 2) - context.measureText(parsedSubtitle.slice(-1)[0]).width) {
                            line.unshift(parsedSubtitle.splice(-1))
                        }
                        context.fillText(line.filter(s => s[0]).join(' '), fonts[type].subTitleSideX, fonts[type].subTitleSideY - 30 * subtitleLine);
                        subtitleLine++
                    }

                    context.font = fonts[type].title;

                    let parsedTitle = place.title.split(` `);
                    let titleLine = 1;

                    while (parsedTitle.length) {
                        let line = [];

                        while (context.measureText(line.join(' ')).width < canvas.width - (fonts[type].titleSideX * 2) - context.measureText(parsedTitle.slice(-1)[0]).width) {
                            line.unshift(parsedTitle.splice(-1))
                        }

                        context.fillText(line.filter(s => s[0]).join(' '), fonts[type].titleSideX, fonts[type].titleSideY - (subtitleLine * 20) - 60 * titleLine);
                        titleLine++
                    }
                    // context.fillText(place.title, fonts[type].titleSideX, fonts[type].titleSideY);


                    const buffer = canvas.toBuffer('image/jpeg')

                    res.attachment(place.title + '_tg.jpg');
                    res.status(200).send(buffer);


                } catch (error) {
                    handleError(error, req)
                    res.sendStatus(500)
                }

                break;


            }
            case 'catalogue': {
                try {
                    let p = await getSitePlace(req.params.slug)

                    devlog(p);

                    if (!p || p === null) return res.sendStatus(404);

                    if (p.image) {
                        let image = loadImage(p.image ?
                            (p.image.original ? p.image.original.hd : '') :
                            '');

                        let pic = await Promise.resolve(image);

                        if (pic) context.drawImage(pic, 0, 0, canvas.width, canvas.height);

                    }

                    let rtint = await Promise.resolve(tint)

                    context.globalCompositeOperation = "multiply";
                    context.drawImage(rtint, 0, 0, canvas.width, canvas.height);

                    context.globalCompositeOperation = "source-over";

                    let icon = await Promise.resolve(placeMark);

                    if (icon) {
                        let iw = icon.width / (icon.height / (canvas.height * 0.20))
                        context.drawImage(icon, (canvas.width / 2) - (iw / 2), (canvas.height * 0.23), iw, canvas.height * 0.20);
                    }

                    let rLogo = await Promise.resolve(logo);

                    context.drawImage(rLogo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                    context.font = fonts[type].type

                    if (!p.place_type) p.place_type == `ресторан`

                    context.fillText(p.place_type.split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height / 2);

                    context.font = fonts[type].title;

                    context.fillText(p.title, canvas.width / 2, canvas.height * 0.58);

                    const buffer = canvas.toBuffer('image/jpeg')

                    res.attachment(p.title + '.jpg');
                    res.status(200).send(buffer);


                } catch (error) {
                    handleError(error, req)
                }


                break;
            }

            case 'afisha': {
                axios.get(`https://apiv2.restorating.ru/api/posters/publication/${req.params.slug}/`).then(pub => {

                    let p = pub.data;

                    let image = p.image ? p.image.original.hd : null;

                    if (image) {
                        image = loadImage(image)
                    }

                    Promise.resolve(image).then(pic => {

                        if (pic) context.drawImage(pic, 0, 0, canvas.width, canvas.height);

                        Promise.resolve(tint).then(tint => {

                            context.globalCompositeOperation = "multiply";
                            context.drawImage(tint, 0, 0, canvas.width, canvas.height);

                            context.globalCompositeOperation = "source-over";


                            Promise.resolve(afishaMatk).then(icon => {
                                if (icon) {
                                    let iw = icon.width / (icon.height / (canvas.height * 0.20))
                                    context.drawImage(icon, (canvas.width / 2) - (iw / 2), (canvas.height * 0.23), iw, canvas.height * 0.20);
                                }

                                Promise.resolve(logo).then(logo => {
                                    context.drawImage(logo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                                    context.font = fonts[type].type

                                    context.fillText(p.place.map(p => p.title).join(', ').split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height / 2);

                                    context.font = fonts[type].title;

                                    context.fillText(p.title, canvas.width / 2, canvas.height * 0.58);

                                    const buffer = canvas.toBuffer('image/jpeg')

                                    res.attachment(p.title + '.jpg');
                                    res.status(200).send(buffer);

                                })


                            })

                        })



                    })
                })
                break;
            }

            case 'promotions': {
                axios.get(`https://apiv2.restorating.ru/api/promotions/publication/${req.params.slug}/`).then(pub => {

                    let p = pub.data;

                    let image = p.image ? p.image.original.hd : null;

                    if (image) {
                        image = loadImage(image)
                    }

                    Promise.resolve(image).then(pic => {

                        if (pic) context.drawImage(pic, 0, 0, canvas.width, canvas.height);

                        Promise.resolve(tint).then(tint => {

                            if (!tint) return;

                            context.globalCompositeOperation = "multiply";
                            context.drawImage(tint, 0, 0, canvas.width, canvas.height);

                            context.globalCompositeOperation = "source-over";


                            Promise.resolve(afishaMatk).then(icon => {
                                if (icon) {
                                    let iw = icon.width / (icon.height / (canvas.height * 0.20))
                                    context.drawImage(icon, (canvas.width / 2) - (iw / 2), (canvas.height * 0.23), iw, canvas.height * 0.20);
                                }

                                Promise.resolve(logo).then(logo => {
                                    context.drawImage(logo, canvas.width / 2 - 150, canvas.height * 0.76, 300, 300 * .09);

                                    context.font = fonts[type].type

                                    context.fillText(p.place.map(p => p.title).join(', ').split("").join(String.fromCharCode(8202)).toUpperCase(), canvas.width / 2, canvas.height / 2);

                                    context.font = fonts[type].title;

                                    context.fillText(p.title, canvas.width / 2, canvas.height * 0.58);

                                    const buffer = canvas.toBuffer('image/jpeg')

                                    res.attachment(p.title + '.jpg');
                                    res.status(200).send(buffer);

                                })
                            })
                        })
                    })
                })
                break;
            }

            default:
                res.sendStatus(404)
                break;
        }
    } catch (error) {
        handleError(error, req, res)
    }
})

module.exports = router;