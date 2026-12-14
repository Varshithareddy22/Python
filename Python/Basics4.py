'''
#Function to check if number is prime
def prime():
    x= int(input("Enter the number:"))
    if x <= 1:
        print(x, "is not prime")
    else:
        for i in range(2, x):
            if x % i == 0:
                print(x, "is not prime")
            break
        else:
            print(x, "is prime")
prime()
'''