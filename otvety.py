# -*- coding: utf-8 -*-
"""
ОТВЕТЫ К ЗАДАНИЯМ из uchebnik.py
Сначала попробуй решить сам! Это лишь один из возможных вариантов.
Для проверки копируй по одному решению и запускай.
"""

# ---------------- ТЕМА 1 ----------------
# 1.1
print("Айдар")
# 1.2
print("Айдар")
print("Алматы")
print("футбол")
# 1.3
print("Первая строка\nВторая строка")
# 1.4: print("2 + 2") выведет текст "2 + 2" (это строка),
#      print(2 + 2) посчитает и выведет 4.

# ---------------- ТЕМА 2 ----------------
# 2.1
name = "Айдар"
age = 14
print(name, age)
# 2.2
price = 100
price = price + 50
print(price)
# 2.3
x = "7"
print(int(x) * 3)  # 21
# 2.4: "5" + "5" даст "55" (склейка строк), 5 + 5 даст 10.

# ---------------- ТЕМА 3 ----------------
# 3.1
print(24 * 60 * 60)          # 86400
# 3.2
print(17 // 5, 17 % 5)       # 3 конфеты каждому, 2 остаётся
# 3.3
r = 5
print(3.14 * r ** 2)         # 78.5
# 3.4: 4 ** 2 = 16, 3 * 16 = 48, 2 + 48 = 50
print(2 + 3 * 4 ** 2)

# ---------------- ТЕМА 4 ----------------
name = "Айдар"
# 4.1
print(len(name))
# 4.2
print(name[0], name[-1])
# 4.3
age = 14
print(f"Меня зовут {name}, мне {age} лет")
# 4.4
s = "python это круто"
print(s.upper().replace("КРУТО", "СУПЕР"))
# (replace после upper: слово уже заглавными, поэтому ищем "КРУТО")
# Другой вариант: print(s.replace("круто", "супер").upper())
# 4.5
print("Python"[2:5])        # tho

# ---------------- ТЕМА 5 ----------------
# 5.1
city = input("Твой город: ")
print("Ты живёшь в городе", city)
# 5.2
a = int(input("Первое число: "))
b = int(input("Второе число: "))
print("Сумма:", a + b)
# 5.3
year = int(input("Год рождения: "))
print("Тебе лет:", 2026 - year)
# 5.4: без int() получится склейка строк: "5" + "3" = "53"

# ---------------- ТЕМА 6 ----------------
# 6.1
n = int(input("Число: "))
if n > 0:
    print("положительное")
elif n < 0:
    print("отрицательное")
else:
    print("ноль")
# 6.2
age = int(input("Возраст: "))
if age < 18:
    print("Доступ закрыт")
else:
    print("Добро пожаловать")
# 6.3
n = int(input("Число: "))
if n % 2 == 0:
    print("чётное")
else:
    print("нечётное")
# 6.4
mark = int(input("Оценка: "))
if mark == 5:
    print("отлично")
elif mark == 4:
    print("хорошо")
elif mark == 3:
    print("удовлетворительно")
else:
    print("плохо")
# 6.5
a = int(input("a: "))
b = int(input("b: "))
c = int(input("c: "))
if a >= b and a >= c:
    print("Самое большое:", a)
elif b >= a and b >= c:
    print("Самое большое:", b)
else:
    print("Самое большое:", c)
# (проще: print(max(a, b, c)))

# ---------------- ТЕМА 7 ----------------
# 7.1
movies = ["Шрек", "Матрица", "Тор", "Аватар", "Холоп"]
print(movies, movies[0], movies[-1])
# 7.2
movies.append("Интерстеллар")
movies.remove("Тор")
print(movies)
# 7.3
numbers = [10, 4, 25, 7]
print(sum(numbers), min(numbers), max(numbers))
# 7.4
print(25 in numbers)         # True
# 7.5
print(sorted(numbers, reverse=True))

# ---------------- ТЕМА 8 ----------------
# 8.1
for i in range(1, 21):
    print(i)
# 8.2
for i in range(2, 21, 2):
    print(i)
# (или: for i in range(1, 21): if i % 2 == 0: print(i))
# 8.3
total = 0
for i in range(1, 101):
    total = total + i
print(total)                 # 5050
# 8.4
names = ["Аня", "Берик", "Света"]
for n in names:
    print(f"Привет, {n}!")
# 8.5
count = 10
while count >= 1:
    print(count)
    count = count - 1
# 8.6
for i in range(1, 11):
    print(f"7 x {i} = {7 * i}")

# ---------------- ТЕМА 9 ----------------
# 9.1
def hello():
    print("Я учусь программировать!")

hello()
hello()
hello()

# 9.2
def square(x):
    return x * x

print(square(9))             # 81

# 9.3
def max_of_two(a, b):
    if a > b:
        return a
    return b

print(max_of_two(3, 8))      # 8

# 9.4
def area_rectangle(width, height):
    return width * height

print(area_rectangle(4, 5))  # 20

# 9.5
def is_adult(age):
    return age >= 18

print(is_adult(20), is_adult(15))

# 9.6
def sum_list(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

print(sum_list([1, 2, 3, 4]))  # 10

# ---------------- ТЕМА 10 ----------------
# 10.1
me = {"имя": "Айдар", "возраст": 14, "город": "Алматы", "хобби": "футбол"}
print(me)
# 10.2
me["школа"] = "№ 25"
me["возраст"] = 15
# 10.3
for key, value in me.items():
    print(f"{key}: {value}")
# 10.4
prices = {"хлеб": 150, "молоко": 400, "сыр": 1200}
item = input("Какой товар? ")
if item in prices:
    print("Цена:", prices[item])
else:
    print("Нет в продаже")
# 10.5
print(sum(prices.values()))  # 1750
