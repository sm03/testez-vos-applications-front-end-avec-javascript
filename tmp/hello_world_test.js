module.exports = {
    test: client => {
        client
            .url('https://duckduckgo.com/')
            .waitForElementVisible('img.minimal-homepage_minimalHeroLogo__AI9lc', 10 * 1000)
            .assert.visible('input[type=text]')
            .setValue('input[type=text]', 'hello world')
            .assert.visible('button[type=submit]')
            .click('button[type=submit')
            .waitForElementVisible('.results--main')
            .assert.visible('#r1-0')
            .assert.visible('#r1-0 div.ikg2IXiCD14iVX7AdZo1')
            .assert.containsText('#r1-0 div.ikg2IXiCD14iVX7AdZo1', '"Hello, World!" program - Wikipedia')
            .click('#r1-0 div.ikg2IXiCD14iVX7AdZo1')
            .assert.visible('#firstHeading')
            .assert.containsText('#firstHeading', '"Hello, World!" program')
    }
}
