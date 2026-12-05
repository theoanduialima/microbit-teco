let Ndado = 0
input.onGesture(Gesture.Shake, function () {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    Ndado = randint(1, 6)
    if (Ndado == 1) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else {
        if (Ndado == 2) {
            basic.showLeds(`
                . . . . .
                . # . . .
                . . . . .
                . . . # .
                . . . . .
                `)
        } else {
            if (Ndado == 3) {
                basic.showLeds(`
                    . . . . .
                    . # . . .
                    . . # . .
                    . . . # .
                    . . . . .
                    `)
            } else {
                if (Ndado == 4) {
                    basic.showLeds(`
                        . . . . .
                        . # . # .
                        . . . . .
                        . # . # .
                        . . . . .
                        `)
                } else {
                    if (Ndado == 5) {
                        basic.showLeds(`
                            . . . . .
                            . # . # .
                            . . # . .
                            . # . # .
                            . . . . .
                            `)
                    } else {
                        if (Ndado == 6) {
                            basic.showLeds(`
                                . . . . .
                                . # . # .
                                . # . # .
                                . # . # .
                                . . . . .
                                `)
                        }
                    }
                }
            }
        }
    }
})
