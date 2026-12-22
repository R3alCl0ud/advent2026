input = []
with open("./part1input.txt", "r") as f:
    input = [ln.rstrip() for ln in f.readlines()]
squares = 0

# print(f'{"":"."^3}{"#":1}{".":1}')
print("".rjust(5, "."))
height = len(input)
width = len(input[0]) - 1
for y in range(height):
    for x in range(width):
        if input[y][x] == "#":
            for offset in range(1, width):
                if (
                    (y + offset) < (height)
                    and (x + offset) < (width)
                    and input[y][x + offset] == "#"
                    and input[y + offset][x + offset] == "#"
                    and input[y + offset][x] == "#"
                ):
                    for lines in range(offset):
                        print(
                            f'{"".rjust(x,".")}{"".center(offset,"#")}{"".rjust(width - (x + offset), ".")}'
                        )
                    print()
                    squares += 1



print(squares)
