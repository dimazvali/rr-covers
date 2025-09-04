// @ts-check

function devlog(v) {
    if (process.env.stage == 'true') {
        console.log(v)
    }
}


module.exports = devlog;
