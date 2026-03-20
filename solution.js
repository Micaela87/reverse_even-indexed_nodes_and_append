/*
  HackerRank Reverse Even-Indexed Nodes and Append
  Software Engineer Preparation Kit
  Given a singly linked list, extract all even-indexed nodes, reverse their order, and append them to the end of the list in one traversal. Return the head of the modified list.
*/

function extractAndAppendSponsoredNodes(head) {
    // Write your code here
    if (!head) {
        return head;
    }
    
    const nodes = [];
    let length = 0;
    let tail = head;
    while (tail) {
        tail = tail.next;
        length++;
    }
    
    let current = head;
    let prev = null;
    let counter = 0;
    let position = 0;
    while (current.next) {
        
        if (counter % 2) {
            prev = current;
        }
        
        if (!counter) {
            
            nodes.push(current.data);
            
            let node = current;
            while (node.next) {
                node = node.next;
            }
            
            node.next = new SinglyLinkedListNode(nodes.at(0));
            
            prev = head.next;
            head = head.next;
            current = current.next;
            tail = node.next;
            counter++;
            position++;
            
            continue;
        }
        
        if (!(counter % 2) && (position <= length)) {
            nodes.unshift(current.data);
            tail.data = nodes.at(0);
            let node = tail;
            let index = 1;
            while (index < nodes.length) {
                node.next = new SinglyLinkedListNode(nodes.at(index));
                node = node.next;
                index++;
            }
            
            prev.next = current.next;
            current = current.next;
            position++;
            counter--;
            continue;
        }
        
        counter++;
        position++;
        current = current.next;
    }

    return head;
}
