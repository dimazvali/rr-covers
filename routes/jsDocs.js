
/**
 * 
 * @param {placesItem} place 
 * @returns 
 */

/**
 * @typedef {object} placesItem
 * @property {Status} status
 * @property {Names}   names
 * @property {Recommendations}   recommendations
 * @property {string}   slug
 * @property {Array}    cuisines
 * @property {Array}    images
 * @property {number}   id
 * @property {GeoLocation}   geo
 * @property {number}   price
 * @property {Lifetime}   lifetime
 * @property {Array}    menus
 * @property {Features}    features
 * @property {Array<Description>}    descriptions
 * @property {Types} types
 * @property {Metros} metros
 * @property {Contacts} contacts
 * 
 */

/**
 * @typedef {object} Status
 * @property {number} id
 * @property {string} name
 * @property {string} code 
 */

/**
 * @typedef {Object} Metro
 * @property {number} id - The unique identifier of the metro station.
 * @property {string} name - The name of the metro station.
 */

/**
 * @typedef {Metro[]} Metros - A list of metro stations.
 */

/**
 * @typedef {Object} Feature
 * @property {number} id - The unique identifier of the feature.
 * @property {string} name - The name of the feature.
 * @property {string} code - The code representing the feature.
 * @property {boolean} is_place_has - Whether the place has this feature.
 * @property {string} description - A description of the feature.
 * @property {Array<Object>} data - Additional data related to the feature (currently empty).
 * @property {string} modified_at - The last modification timestamp in YYYY-MM-DD HH:mm:ss format.
 * @property {Array<Object>} halls - Associated halls (currently empty).
 * @property {number} order_by - The order in which this feature should be displayed.
 */

/**
 * @typedef {Feature[]} Features - A list of features.
 */

/**
 * @typedef {Object} Types
 * @property {TypeItem} main - The main type information.
 * @property {TypeItem[]} list - A list of types.
 */

/**
 * @typedef {Object} TypeItem
 * @property {number} id - The unique identifier of the type.
 * @property {string} name - The name of the type.
 */

/**
 * @typedef {Object} Recommendations
 * @property {boolean} table - Whether table reservations are recommended.
 * @property {boolean} banquets - Whether banquets are recommended.
 */

/**
 * @typedef {Object} Description
 * @property {DescriptionType} type - The type of the description.
 * @property {string} content - The HTML content of the description.
 * @property {string} modified_at - The last modification timestamp in YYYY-MM-DD HH:mm:ss format.
 */

/**
 * @typedef {Object} DescriptionType
 * @property {number} id - The unique identifier of the description type.
 * @property {string} name - The name of the description type.
 * @property {string} code - The code representing the description type.
 */

/**
 * @typedef {Object} Lifetime
 * @property {string} open_date - The opening date in YYYY-MM-DD format.
 * @property {?string} close_date - The closing date in YYYY-MM-DD format (or null if not closed).
 * @property {Array<Object>} seasons - List of seasons (currently empty).
 * @property {Timetable[]} timetables - The list of timetables.
 */

/**
 * @typedef {Object} Timetable
 * @property {TimetableType} type - The type of timetable.
 * @property {string} title - The title of the timetable (e.g., operating hours).
 * @property {ScheduleEntry[]} list - The schedule entries for each day of the week.
 */

/**
 * @typedef {Object} TimetableType
 * @property {number} id - The unique identifier of the timetable type.
 * @property {string} name - The name of the timetable type.
 * @property {string} code - The code of the timetable type.
 */

/**
 * @typedef {Object} ScheduleEntry
 * @property {number} day_of_week - The day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday).
 * @property {string} title - The time range as a formatted string.
 * @property {string} start - The start time in HH:mm format.
 * @property {string} end - The end time in HH:mm format.
 * @property {string} searchStart - The searchable start time.
 * @property {string} searchEnd - The searchable end time.
 * @property {boolean} is_closed - Whether the location is closed on this day.
 */
/**
 * @typedef {Object} Names
 * @property {string} title - The main title.
 * @property {string} sort - The sorting-friendly name.
 * @property {string[]} search - A list of search-friendly names.
 */

/**
 * @typedef {Object} GeoLocation
 * @property {City} city - The city details.
 * @property {Districts} districts - The districts information.
 * @property {string} street - The street name.
 * @property {string} house - The house number.
 * @property {Array<Object>} search_addresses - List of search addresses (currently empty).
 * @property {Coordinates} location - The latitude and longitude coordinates.
 */

/**
 * @typedef {Object} City
 * @property {number} id - The unique identifier for the city.
 * @property {string} name - The name of the city.
 * @property {string} code - The city code.
 */

/**
 * @typedef {Object} Districts
 * @property {District} main - The main district details.
 * @property {District[]} list - A list of districts.
 */

/**
 * @typedef {Object} District
 * @property {number} id - The unique identifier for the district.
 * @property {string} name - The name of the district.
 */

/**
 * @typedef {Object} Coordinates
 * @property {string} latitude - The latitude coordinate.
 * @property {string} longitude - The longitude coordinate.
 */

/**
 * @typedef {Object} ContactType
 * @property {number} id - The ID of the contact type.
 * @property {string} name - The name of the contact type.
 * @property {string} code - The code of the contact type.
 */

/**
 * @typedef {Object} Phone
 * @property {number} id - The ID of the phone.
 * @property {string} value - The phone number.
 * @property {string} description - The description of the phone.
 * @property {boolean} is_inside - Indicates if the phone is inside.
 * @property {ContactType[]} types - The types of the phone.
 */

/**
 * @typedef {Object} Email
 * @property {number} id - The ID of the email.
 * @property {string} value - The email address.
 * @property {string} description - The description of the email.
 * @property {ContactType[]} types - The types of the email.
 */

/**
 * @typedef {Object} Contacts
 * @property {Phone[]} phones - The list of phones.
 * @property {Email[]} emails - The list of emails.
 */


/**
 * @typedef {Object} SiteRating
 * @property {number} review_count - The number of reviews.
 * @property {number} average - The average rating.
 * @property {number} kitchen - The kitchen rating.
 * @property {number} interior - The interior rating.
 * @property {number} service - The service rating.
 */

/**
 * @typedef {Object} Image
 * @property {ImageResolution} original - The original resolution images.
 * @property {ImageResolution} thumbnail - The thumbnail resolution images.
 */

/**
 * @typedef {Object} ImageResolution
 * @property {string} sd - The standard definition image URL.
 * @property {string} sd2x - The double resolution standard definition image URL.
 * @property {string} hd - The high definition image URL.
 * @property {string} hd2x - The double resolution high definition image URL.
 */

/**
 * @typedef {Object} SitePlace
 * @property {number} id - The unique identifier of the place.
 * @property {string} city - The city code.
 * @property {string} title - The title of the place.
 * @property {string} subtitle - The subtitle of the place.
 * @property {string} short_description - The short description of the place.
 * @property {string} slug - The slug of the place.
 * @property {string} address - The address of the place.
 * @property {string} place_type - The type of the place.
 * @property {SiteRating} rating - The rating details of the place.
 * @property {Image|null} image - The image details of the place.
 * @property {boolean} place_mark - The place mark status.
 * @property {number} bill - средний чек
 */


/**
 * @typedef {object} redmineProject
 * @property {number} id - Project ID.
 * @property {string} name - Project name.
 */

/**
 * @typedef {Object} RedmineTask
 * @property {number} id - Unique identifier of the task/issue.
 * @property {string} subject - Short title of the task.
 * @property {string} [description] - Detailed description (optional).
 * @property {redmineProject} project - Project the task belongs to.
 
 * @property {Object} tracker - Tracker type (e.g. Bug, Feature).
 * @property {number} tracker.id - Tracker ID.
 * @property {string} tracker.name - Tracker name.
 * @property {Object} status - Current status of the task.
 * @property {number} status.id - Status ID.
 * @property {string} status.name - Status name.
 * @property {Object} [priority] - Priority of the task.
 * @property {number} priority.id - Priority ID.
 * @property {string} priority.name - Priority name.
 * @property {Object} [author] - Author of the task.
 * @property {number} author.id - Author ID.
 * @property {string} author.name - Author name.
 * @property {Object} [assigned_to] - Assignee (optional).
 * @property {number} assigned_to.id - Assignee ID.
 * @property {string} assigned_to.name - Assignee name.
 * @property {Object} [category] - Category of the task (optional).
 * @property {number} category.id - Category ID.
 * @property {string} category.name - Category name.
 * @property {Object} [fixed_version] - Target version (optional).
 * @property {number} fixed_version.id - Version ID.
 * @property {string} fixed_version.name - Version name.
 * @property {string} start_date - Task start date (YYYY-MM-DD).
 * @property {string} [due_date] - Due date (YYYY-MM-DD, optional).
 * @property {number} [done_ratio] - Progress (0–100%).
 * @property {string} created_on - Creation timestamp (ISO8601).
 * @property {string} updated_on - Last update timestamp (ISO8601).
 * @property {string} [closed_on] - Closing timestamp if task is closed.
 */

export const Types = {}
