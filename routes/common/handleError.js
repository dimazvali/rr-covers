
// @ts-check

const { default: axios } = require("axios");
const slack = require("./slack");

/**
 * 
 * @param {Error} err 
 * @param {*} [req] 
 * @param {*} [res]
 */

async function handleError(err, req, res) {
    console.log(err);
    if(res) res.status(500).send(err.message)
    await slack('it-reports', `ошибка запроса ${req ? req.params : ``}: ${err.message}`)
    logError(err);
}



async function logError(err) {
    try {
        await axios.post(`https://api2.restorating.ru/logs`,{
            project: `inner-node`,
            environment: process.env.stage ? `dev` : `prod`,
            type: `error`,
            data: {
                err: err.message
            }
        })
    } catch (error) {
        
    }
}

module.exports = handleError