// @ts-check

const { default: axios } = require('axios');


/**
 * 
 * @param {string|number} slug
 * @returns {Promise<import('../jsDocs').SitePlace|null>} 
 */
async function getSitePlace(slug){
    if(!slug) return null;
    try {
        let siteData = await axios.get(`https://apiv2.restorating.ru/api/places/${slug}/?city=msk&place_fields[]=place_type,rating,subtitle,place_mark,bill`);
        return siteData.data;
    } catch (error) {
        return null;   
    }
    
}

module.exports = getSitePlace