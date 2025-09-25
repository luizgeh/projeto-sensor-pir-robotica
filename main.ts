/*

.##.......##.....##.####.########..######...########.##.....##
.##.......##.....##..##.......##..##....##..##.......##.....##
.##.......##.....##..##......##...##........##.......##.....##
.##.......##.....##..##.....##....##...####.######...#########
.##.......##.....##..##....##.....##....##..##.......##.....##
.##.......##.....##..##...##......##....##..##.......##.....##
.########..#######..####.########..######...########.##.....##

Twitter: @luizgeh
Github: https://github.com/luizgeh

Copyrigth Luiz Guilherme (luizgeh), all rigths reserved.

*/

let pinRead = pins.digitalReadPin(DigitalPin.P15)

function sensorDetected(): boolean
{
    return pinRead == 1;
}

basic.forever(function () {
    if (sensorDetected())
    {
        music.play(music.stringPlayable("A B A B", 120), music.PlaybackMode.UntilDone)
    }
})

//Testando som...
/*input.onLogoEvent(TouchButtonEvent.Touched, function () {
    basic.forever(function () {
        music.play(music.stringPlayable("C5", 240), music.PlaybackMode.UntilDone)
    })
})*/