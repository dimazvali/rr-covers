//@ts-check

var axios = require('axios').default;

var cron = require('node-cron');

let token = axios.post('https://iam.restorating.ru/auth/realms/prod/protocol/openid-connect/token', `grant_type=client_credentials&client_id=client-forms&client_secret=${process.env.clientSecret}`, {
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json'
    }
}).then(r => r.data.access_token);


if (!process.env.stage) {
    cron.schedule('0 0,6,12,18 * * *', () => {
        axios.post('https://iam.restorating.ru/auth/realms/prod/protocol/openid-connect/token', `grant_type=client_credentials&client_id=client-forms&client_secret=${process.env.clientSecret}`, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            }
        }).then(r => {
            token = r.data.access_token
        })
    });
}


/**
 * 
 * @param {*} [place] 
 * @param {*} [slug]
 * @returns {Promise<false|import('./jsDocs').placesItem|string>}
 */
function getToken(place, slug) {

    return Promise.resolve(token).then(t => {
        
        if (!place) return t

        if (!slug) return axios.get(`https://api-places.restorating.ru/v1.0/places/${place}`, {
            headers: {
                'Authorization': `Bearer ${t}`
            }
        }).then(p => {
            return p.data
        }).catch(err => {
            console.log(err)
            return false;
        })

        if (slug) {

            return axios.get(`https://api-places.restorating.ru/v1.0/places?filter[slug]=${slug}`, {
                headers: {
                    'Authorization': `Bearer ${t}`
                }
            }).then(p => {
                return p.data[0]
            }).catch(err => {
                console.log(err)
                return false;
            })
        }
    })

}




module.exports = getToken;