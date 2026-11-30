const DEBUG = false;
let DATA_SOURCE = "remote" // remote or local
let CONSOLE_STATE = ""; // open keeps console open

const collection_url = 'https://totkindgott.github.io/collection.html';
const search_url = 'https://totkindgott.github.io/search.html?search=';
const csv_url = 'https://totkindgott.github.io/collection.csv';
//const csv_url = './collection.csv';  // local file
    
const inputs = document.querySelectorAll('input');

inputs.forEach(input => {
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', false);
}); // forEach block ends

function LOG(...text) {
    DEBUG && console.log(text.join(" "));
    OUTPUT(text.join(" "), "message")
};

function ERROR(...text) {
    DEBUG && console.error(text.join(" "));
    OUTPUT(text.join(" "), "error")
};

function WARN(...text) {
    DEBUG && console.warn(text.join(" "));
    OUTPUT(text.join(" "), "warning");
};

function SUCCESS(...text) {
    DEBUG && console.log(text.join(" "));
    OUTPUT(text.join(" "), "success");
};

function HIGHLIGHT(...text) {
    OUTPUT(text.join(" "), "highlight");
};

function OPTION(...text) {
    OUTPUT(text.join(" "), "option");
};

function NOTE(...text) {
    DEBUG && console.log(text.join(" "));
    OUTPUT(text.join(" "), "note");
};

function TITLE(...text) {
    OUTPUT(text.join(" "), "title");
}

function ITEM(...text) {
    OUTPUT(text.join(" "), "item");
}

function CLIP(...text) {
    OUTPUT(text.join(" "), "clip");
};

function TRACK(...text) {
    OUTPUT(text.join(" "), "track")
}

function OUTPUT(text, alert_type, scroll=true) {
    //setTimeout(() => {document.getElementById("messages").innerHTML += `<p class="${alert_type}" onclick="copy('${text}')">${text}</p><hr />`;
    //document.getElementById("messages").lastChild.scrollIntoView()}, 100);
    if (alert_type == "clip") {
    document.getElementById("messages").innerHTML += `<p class="${alert_type}" onclick="copy('${text}')">${text}</p>`;
    } else {
    document.getElementById("messages").innerHTML += `<p class="${alert_type}">${text}</p>`;
    };
    if (scroll) {
        document.getElementById("messages").lastChild.scrollIntoView();
    };
};

function INLINE_ACTION(title, action, dangerous=false) {
    let _console = document.getElementById("messages");
    if (!dangerous) {
        _console.innerHTML += `<p class="inline_action" onclick="${action}">[ ${title} ] </p>`;
    } else {
        _console.innerHTML += `<p class="inline_action critical" onclick="${action}">[ ${title} ] </p>`;
    };
    _console.lastChild.scrollIntoView();
};

function INLINE_BUTTON(title, action, dangerous=false) {
    let _console = document.getElementById("messages");
    if (!dangerous) {
        _console.innerHTML += `<p class="inline_button" onclick="${action}">${title}</p>`;
    } else {
        _console.innerHTML += `<p class="inline_button critical" onclick="${action}">${title}</p>`;
    };
    _console.lastChild.scrollIntoView();
};

function checkMode() {
    // checks if dark mode was previously selected
    LOG(">>> checkMode() <span class='tag path'>scripts.js</span>");
    try {
        if (localStorage.getItem("mode") == "dark") {
            let element = document.body;
            element.classList.toggle("dark-mode");
                NOTE("dark mode: ON");
        } else {
                NOTE("dark mode: OFF");
        }; // if block ends
    } catch (error) {
        let element = document.body;
        if (element.classList.includes("dark-mode")) {
            WARN("alt dark mode: ON");
        } else {
            WARN("alt dark mode: OFF");
        };
    };
    try {
        if (localStorage.getItem("console") == "open") {
        NOTE("console auto-dismiss: OFF");
            setTimeout(() => { // is not yet loaded
                consoleKeepOpen();
            //NOTE("console auto-dismiss: OFF");
                openMessages();
            }, 100);
        } else {
            NOTE("console auto-dismiss: ON");
        };
    } catch (error) {
        NOTE("no value in localStorage for console");
    };
    INLINE_ACTION("toggle between dark/light modes", "toggleDarkMode()");
}; // checkMode function ends

function toggleDarkMode() {
    // switches between dark & light modes
    var element = document.body;
    element.classList.toggle("dark-mode");
    if (localStorage.getItem("mode") !== "dark") {
        localStorage.setItem("mode", "dark");
        //NOTE("dark mode: ON");
    } else {
        localStorage.setItem("mode", "light");
        //NOTE("dark mode: OFF");
    }; // if else block ends
}; // toggleDarkMode function ends


function openMenu() {
    // opens main navigation menu
    document.getElementById("menu").style.width = "100%";
    document.getElementById("menu_list").classList.remove("fade-out");
    document.getElementById("menu_list").classList.add("fade-in");
    document.getElementById("menu").style.opacity = 1;
    document.getElementById("menu_close_button").classList.remove("closed");
}; // openMenu function ends


function closeMenu() {
    // closes main navigation menu
    document.getElementById("menu_close_button").classList.add("closed");
    document.getElementById("menu_list").classList.add("fade-out");
    document.getElementById("menu_list").classList.remove("fade-in");
    document.getElementById("menu").style.width = "0%";
}; // closeMenu function ends


function toggleMenu() {
    // opens menu if closed and closes if open
    if (document.getElementById("menu").style.width == "100%") {
        closeMenu();
    } else {
        openMenu();
    }; // if else block ends
}; // toggleMenu function ends


function positionFooter() {
    //if (countResults() == 0) {
        //document.getElementById("page_footer").classList.add("fixed-position");
    //} else {
        //document.getElementById("page_footer").classList.remove("fixed-position");
    //}; // if else block ends

    var body = document.body,
        html = document.documentElement;
    
    var viewport = window.innerHeight;    
    var footer = document.getElementById("page_footer");
    var footerHeight = footer.scrollHeight;
    var pageHeight = Math.max(
        body.scrollHeight,
        body.offsetHeight, 
        html.clientHeight,
        html.scrollHeight,
        html.offsetHeight);
    
    if (pageHeight - footerHeight > viewport - footerHeight) {
        footer.className = "";
    } else {
        footer.className = "fixed-position";
    }; // if else block ends
}; // positionFooter function ends


function countResults() {
    // gets a count of visible carDivs
    let result_count =  document.querySelectorAll(".visible").length;
    return result_count;
}; // countResults function ends


function updateCount(count = 0) {
    // outputs count in #counter
    if (count === 0) {
        document.getElementById("counter").setAttribute("value", countResults());
    } else {
        document.getElementById("counter").setAttribute("value", count);
    }; // if else block ends
}; // updateCount function ends


function hideDivsOnEmpty() {
    // if search is cleared hides every searchable visible div
    if (document.getElementById("search_bar").value == "") {
        cardivs = document.getElementsByClassName('searchable');
        for (let i = 0; i < cardivs.length; i++) {
            cardiv = cardivs[i];
            cardiv.style.display =  "none";
            cardiv.classList.remove('visible');
        }; // for loop ends
        updateCount();
    }; // if block ends
}; // hideDivsOnEmpty function ends


function toggleDetails() {
    detailsTags = document.getElementsByTagName('details');
    LOG(">>> toggleDetails() ...")
    for (let i = 0; i < detailsTags.length; i++) {
        detailsTag = detailsTags[i];
        if (detailsTag.open == true) {
            detailsTag.open = false
        } else {
            detailsTag.open = true;
        }; // if else block ends
    }; // for loop block ends
}; // function toggleDetails ends


function toggleView() {
    try {
        let div = document.getElementById("frame");
        if (div.classList.contains("collage")) {
            if (div.classList.contains("third")) {
                div.classList.remove("third");
                div.classList.add("half");
            } else if (div.classList.contains("half")) {
                div.classList.remove("half");
                div.classList.add("full");
            } else if (div.classList.contains("full")) {
            div.classList.remove("collage");
            div.classList.remove("full");
            } else {
                console.alert('error');
            }; // if else block ends
        } else {
            div.classList.add("collage");
            div.classList.add("third");
        }; // if else block ends
    } catch (error) {
        void(0);
    }; // try catch block ends
    try {
        let div = document.getElementById("results");
        if (div.classList.contains("collage")) {
            
            if (div.classList.contains("third")) {
                div.classList.remove("third");
                div.classList.add("half");
            } else if (div.classList.contains("half")) {
                div.classList.remove("half");
                div.classList.add("full");
            } else if (div.classList.contains("full")) {
            div.classList.remove("collage");
            div.classList.remove("full");
            } else {
                console.alert('error');
            };
        } else {
            div.classList.add("collage");
            div.classList.add("third");
        }; // if else block ends
    } catch (error) {
        void(0);
    }; // try catch block ends
}; // toggleView function ends


function searchModels() {
    // searches through data-index attribute of every <div> of class "searchable"
    LOG(">>> searchModels() <span class='tag path'>scripts.js</span>");
    let search_query = document.getElementById('search_bar').value;
    NOTE("search query:", search_query);
    search_query = search_query.toLowerCase();
    let carDivs = document.getElementsByClassName('searchable');
    for (i = 0; i < carDivs.length; i++) {
        if (
        carDivs[i].getAttribute("data-index").toLowerCase().includes(search_query)) {
                
            if (carDivs[i].nodeName == 'TR') {
                carDivs[i].style.display = "table-row";
            } else {
                carDivs[i].style.display = "block";
            };
            carDivs[i].classList.add("visible");
        }
        else {
            carDivs[i].style.display = "none";
            carDivs[i].classList.remove("visible");
        }; // if else block ends
    }; // for loop ends
    updateCount();
    SUCCESS("searchModels() run status: OK");
}; // searcbModels function ends


function clearSearch() {
    LOG(">>> clearSearch() <span class='tag path'>scripts.js</span>");
    document.getElementById("search_bar").setAttribute("value", '');
    document.getElementById("search_bar").value = "";
    try {
        document.getElementById("tags_input").value = "";
        document.getElementById("years_input").value = "";
        document.getElementById("series_input").value = "";
                
        document.getElementById("sources_input").value = "";
        document.getElementById("conditions_input").value = "";
    } catch (error) {
        void(0);
    }; // try catch block ends
    //searchModels();
    SUCCESS("clearSearch() run status: OK");
}; // clearSearch function ends


function searchFor(search_query) {
    // searches through data-index attribute of every carDiv for specified query passed as argument
    //clearSearch()
    search_query = search_query.toLowerCase();
    document.getElementById('search_bar').setAttribute("value", search_query);
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("search", search_query);
    let carDivs = document.getElementsByClassName('searchable');
    for (i = 0; i < carDivs.length; i++) {
        if (
        carDivs[i].getAttribute("data-index").toLowerCase().includes(search_query)) {
                carDivs[i].style.display = "list-item";
            carDivs[i].classList.add("visible");
        }
        else {
            carDivs[i].style.display = "none";
            carDivs[i].classList.remove("visible");
        };
    };
    updateCount();
};


function parseURL() {
    // search by parsing url parameter
    // add ?search= + query at url end
    LOG(">>> parseURL() <span class='tag path'>scripts.js</span>");
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    if (urlParams.has('search') == true) {
        var searchQuery = urlParams.get('search');
        document.getElementById('search_bar').setAttribute("value", searchQuery);
        //searchModels();
    } else {
        NOTE("parseURL() has not detected any parameters");
    }; // if block ends
    if (urlParams.has('mode') == true) {
        var mode = urlParams.get('mode');
        if (mode == 'dark') {
            document.body.classList.add('dark-mode');
        }; // if subblock ends
    }; // if block ends
}; // function parseURL ends


function getCollection() {
    // parses collection.html and loads it into a div id=frame
    fetch(collection_url)
        .then(response =>  response.text())
        .then(htmlContent => {
                var parser = new DOMParser();
                var full_html = parser.parseFromString(htmlContent, "text/html");
                var models_html = full_html.getElementById("results");
                var result_html = models_html.innerHTML;
                document.getElementById("frame").innerHTML = result_html;
            })
        .catch(error => console.error('Error fetching file:', error))
}; // getCollection function ends


function loadingSequence() {
    parseURL();
    positionFooter();
}; // loadingSequence function ends


function setSearchRedirect() {
    // passes search text as URL arguments to search.html
    LOG(">>> setSearchRedirect() <span class='tag path'>scripts.js</span>")
    document.getElementById("search_bar").addEventListener("change", function event() {
        let search_query = document.getElementById("search_bar").value;
        let parsing_url = search_url + encodeURI(search_query.toLowerCase());
        window.open(parsing_url, '_self');
        }); // function event ends
        NOTE('==> search redirect set to search.html');
}; // function setSearchRedirect ends


async function parseAndSearch() {
    await getCollection();
    await parseURL();
    setTimeout(() => {
        searchModels();
        //hideDivsOnEmpty();
        //positionFooter();
    }, 2000); // setTimeout ends
}; // function parseAndSearch ends


function replaceDaysSince() {
        var today = Date.now();
        var stores = document.getElementsByClassName('store');
        
        for (s = 0; s < stores.length; s++) {
            calcDays(stores[s]);
        };
        
         function calcDays(store) {
             var rows = store.getElementsByTagName("tr");
             for (r = 0; r < rows.length; r++) {
                 if (rows[r].className != "subheader") {
                     let date = rows[r].getElementsByClassName("date")[0].innerText;
                     let diff = parseInt((today - Date.parse(date)) / (1000 * 60 * 60 * 24));
                rows[r].getElementsByClassName("timelapse")[0].innerHTML =  diff + ' days ago';
                     };
                 };
             };
        };


function showExtraControls() {
    let extraControls = document.getElementById("dropdown");
    extraControls.className = "shown";
};

function hideExtraControls() {
    let extraControls = document.getElementById("dropdown");
    extraControls.className = "";
};

function toggleExtraControls() {
    let extraControls = document.getElementById("dropdown");
    if (extraControls.className == "shown") {
         hideExtraControls();
    } else {
        showExtraControls();
    };
};

function showNotification(text) {
    var el = document.getElementById("notification");
    el.innerHTML = `<pre>${text}</pre>`;
    el.style.display = "block";
    setTimeout(hideNotification, 1000);
}

function hideNotification() {
    document.getElementById("notification").style.display = "none";
}

function toggleMessages() {
    let msgs = document.getElementById("messages");
    if (msgs.style.display == "none") {
        msgs.style.display = "block";
    } else {
        msgs.style.display = "none";
    };
};

function openMessages() {
    document.getElementById("messages").style.display = "block";
};

function hideMessages() {
    document.getElementById("messages").style.display = "none";
};

function copy(text) {
    navigator.clipboard.writeText(text);
    showNotification("copied");
}

function consoleAutoDismiss() {
    CONSOLE_STATE = "";
    document.getElementById("console_toggle").style.backgroundImage = 'url("Images/Icons/terminal-outline.svg")';
    localStorage.setItem("console", "")
        NOTE("console auto-dismiss: ON")
}; 

function consoleKeepOpen() {
    CONSOLE_STATE = "open";
    document.getElementById("console_toggle").style.backgroundImage = 'url("Images/Icons/terminal.svg")';
    localStorage.setItem("console", "open")
    NOTE("console auto-dismiss: OFF")
};

function toggleConsoleState() {
    if (CONSOLE_STATE == "") {
        consoleKeepOpen();
    } else {
        consoleAutoDismiss();
    };
};

const getCSV = async () => {
    try {
        let start = performance.now();
        LOG(">>> getCSV() <span class='tag path'>scripts.js</span>");
        const res = DATA_SOURCE == "remote" ? await fetch(csv_url) : await fetch("./collection.csv");
        if (res.status === 200) {
            const data = await res.text();
        document.getElementById("csv").innerHTML = data;
        if (DATA_SOURCE == "remote") {
            SUCCESS(`fetch("${csv_url}") response status: ${res.status}`);
            NOTE(`fetched ${data.length.toLocaleString("en-US")} characters`);
            } else {
            // workaround for Textastic's header and <p> in local fetch()
            const parser = new DOMParser();
            let doc = parser.parseFromString(data, 'text/html');
            document.getElementById("csv").innerHTML = doc.querySelector("p").innerText;
            SUCCESS(`fetch("./collection.csv") response status: ${res.status}`);
            }
            //OUTPUT(data.trim());
            let end = performance.now();
            NOTE(`getCSV() executed in <span class="tag time">${Number((end - start)/1000).toFixed(2)}s</span>`);
        } else {
            ERROR(`Error code ${res.status} in fetch(${csv_url})`);
        }; // if / else block ends
    } catch (error) {
        ERROR(`Error in getCSV(): ${error}`);
        //INLINE_ACTION(`Retry fetching "${DATA_SOURCE} file`, getCSV, true);
    } finally {
        SUCCESS("getCSV() run status: OK");
    }; // try / catch block ends
}; // getCSV declaration ends


function importExternalJS(url) {
    let script = document.createElement('script');
    script.src = url;
    script.type = 'text/javascript';
    script.defer = true;
    document.head.appendChild(script);
};


function generateDataIndex(csv) {
    let csvalues = csv.split(",");
    let _name = csvalues[3];
    let _series = csvalues[0];
    let _year = csvalues[1];
    let _tag = csvalues[9];
    //let _image = csvalues[11];
    let _condition = csvalues[6];
    //let _part = csvalues[2];
    let _number = csvalues[4];
    let _origin = csvalues[7];
    //let _stamp = csvalues[5];
    //let _url = csvalues[8];
    let _note = csvalues[12];
    //let _quantity = csvalues[10];
    return `model:${_name} series:${_series} year:${_year} tag:${_tag} source:${_origin} number:${_number} ${_condition} note:${_note}`;
}

function generateImageName(csv) {
    var image_name;
    let csvalues = csv.split(",");
    let _name = csvalues[3];
    let _series = csvalues[0];
    let _year = csvalues[1];
    let _tag = csvalues[9];
    let _image = csvalues[11];
    let _condition = csvalues[6];
    let _part = csvalues[2];
    let _number = csvalues[4];
    let _origin = csvalues[7];
    //let _stamp = csvalues[5];
    //let _url = csvalues[8];
    let _note = csvalues[12];
        
    if (_year) {
        if (_series.includes(_year)) {
            // omit year if it is in series name
            image_name = _name + " (" + _series + ")";
        } else {
            image_name = _name + " (" + _series + " " + _year.toString() + ")";
    };
        
    if (_image) {
        // color variation
        image_name += " [" + _image + "]";
    } else if (_tag) {
        // type variation
        image_name += " [" + _tag + "]";
        };
    } else {
        if (_tag) {
            image_name = _name + " (" + _series + ") [" + _tag + "]";
        } else {
            image_name = _name + " (" + _series + ")";
        };
    };
    // replace colons with dashes
    image_name = image_name.replace(":", " -");
    // replace forward slashes with underscores
    image_name = image_name.replace("/", "_");
    return image_name + ".jpeg";
}; // generateImageName() ends

function generateCSV(series, year, part, name, number, stamp, condition, origin, url, tag, quantity, image, note) {

    return `${series},${year},${part},${name},${number},${stamp},${condition},${origin},${url},${tag},${quantity},${image},${note}`;
    
}; // generateCSV() ends