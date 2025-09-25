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
        basic.showIcon(IconNames.No, 0)
        music.play(music.stringPlayable("C5", 240), music.PlaybackMode.UntilDone)
    }
})