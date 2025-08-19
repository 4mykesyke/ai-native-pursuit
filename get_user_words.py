#!/usr/bin/env python3
"""
User Input Collection Script
Collects a noun, verb, and adjective from user input.
"""

def get_user_words():
    """
    Asks the user for a noun, a verb, and an adjective, and returns these three words.

    Returns:
        tuple: A tuple containing the noun, verb, and adjective entered by the user.
    """
    try:
        # Prompt the user to enter a noun and store it
        noun = input("Please enter a noun: ").strip()
        if not noun:
            print("Warning: Empty noun entered")
        
        # Prompt the user to enter a verb and store it
        verb = input("Please enter a verb: ").strip()
        if not verb:
            print("Warning: Empty verb entered")
        
        # Prompt the user to enter an adjective and store it
        adjective = input("Please enter an adjective: ").strip()
        if not adjective:
            print("Warning: Empty adjective entered")
        
        # Return the three words as a tuple
        return noun, verb, adjective
    except KeyboardInterrupt:
        print("\nOperation cancelled by user")
        return None, None, None
    except Exception as e:
        print(f"An error occurred: {e}")
        return None, None, None

if __name__ == "__main__":
    print("=== Word Collection Tool ===")
    user_noun, user_verb, user_adjective = get_user_words()
    
    if all([user_noun, user_verb, user_adjective]):
        print(f"\nYou entered: Noun='{user_noun}', Verb='{user_verb}', Adjective='{user_adjective}'")
    else:
        print("\nIncomplete input received. Please try again.") 