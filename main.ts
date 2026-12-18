input.onButtonPressed(Button.A, function () {
    music.play(music.createSoundExpression(WaveShape.Square, 1600, 1, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        . # . # .
        . # . # .
        . . . . .
        # # . # #
        . # # # .
        `)
    basic.pause(1000)
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Sad)
    music.play(music.stringPlayable("C C D C - - - - ", 120), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
music.play(music.stringPlayable("C5 - B A G F G F ", 120), music.PlaybackMode.UntilDone)
basic.showIcon(IconNames.SmallDiamond)
basic.pause(100)
basic.showIcon(IconNames.Diamond)
basic.clearScreen()
basic.showString("yo")
