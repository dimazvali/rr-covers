// @ts-check

const {
    default: axios
} = require("axios");

/**
 * @param {string} channel код канала (из числа заданных)
 * @param {string|boolean} [text] текст сообщения (если задан, последующий блок данных игонируется)
 * @param {object} [data]
 * @param {boolean} [force] если вместо кода канала нужен заданный id
 */

async function slack(channel, text, data, force) {

    try {

        let channels = {
            'activation': process.env.slackChannelActivation,
            'all': process.env.slackChannelAll,
            'banquet': process.env.slackChannelBanq,
            'buh': process.env.slackChannelBuh,
            'cc-reports': process.env.slackChannelCCReports,
            'cc': process.env.slackChannelCC,
            'ed-er': process.env.slackChannelEdEr,
            'ed': process.env.slackChannelEd,
            'it-reports': process.env.slackChannelItRep,
            'it-test-reports': process.env.slackChannelitTestReports,
            'it': process.env.slackChannelIt,
            'marketing': process.env.slackChannelMarketing,
            'missed': process.env.slackChannelMissed,
            'promo': process.env.slackChannelPromo,
            'reviews': process.env.slackChannelReviews,
            'sales-reports': process.env.slackChannelSalesReports,
            'sales': process.env.slackChannelSales,
            'sd-stats': process.env.slackChannelSDStats,
            'sd': process.env.slackChannelSD,
            'secret': process.env.slackChannelSecret,
            'test': process.env.slackChannelTest,
            'tgq': process.env.slackChannelTGQ,
            'bot-logs': process.env.slackChannelBotLog,
        }

        if (data) {

            let d = {
                channel: channels[channel] || (force ? channel : false) || process.env.slackChannelEd,
            };

            if (!data.blocks && !data.text) {
                d.blocks = data
            } else {
                for (const key in data) {
                    if (key !== 'channel') {
                        d[key] = data[key]
                    }
                }
            }

            return axios({
                method: 'post',
                url: 'https://slack.com/api/chat.postMessage',
                headers: {
                    'Authorization': 'Bearer ' + process.env.slackAuth,
                    'Content-Type': 'application/json'
                },
                data: JSON.stringify(d)
            }).then(r => {
                return r.data
            }).catch(err => {
                alertAdmin(err, channel, text, data)
                return err
            })

        } else {
            let r = await axios({
                method: 'post',
                url: 'https://slack.com/api/chat.postMessage',
                headers: {
                    'Authorization': 'Bearer ' + process.env.slackAuth,
                    'Content-Type': 'application/json'
                },
                data: JSON.stringify({
                    text: text,
                    channel: channels[channel] || (force ? channel : false) || process.env.slackChannelEd
                })
            })

            return r.data;

        }

    } catch (err) {
        alertAdmin(err, channel, text, data)
        return err
    }
}

function alertAdmin(err,channel,text,data){
    axios.post('https://api.telegram.org/bot' + process.env.reportTelegramToken + '/sendMessage',
        {
            chat_id: process.env.reportTelegramUser,
            text: `Ошибка отправки сообщения в слак: ${err.data ? err.data : (err.message ? err.message : '')}
            Канал: ${channel},
            ${text? `сообщение: ${text}` : JSON.stringify(data,null,2)}`
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}


module.exports = slack