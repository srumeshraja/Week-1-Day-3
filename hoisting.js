//Learn var vs let vs const and understand variable scoping
const browserVersion = "Chrome";

function getBrowserVersion() {
    if (browserVersion === "Chrome") {
        var browserVersion = "Firefox";
    }

    console.log(browserVersion);
}

function getBrowser_Version() {
    if (browserVersion === "Chrome") {
        let browserVersion = "Firefox";
    }

    console.log(browserVersion);
}

getBrowserVersion();

getBrowser_Version();