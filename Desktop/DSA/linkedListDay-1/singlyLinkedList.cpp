#include<iostream>
using namespace std;

class Node {
    public:
    int data;

    Node* next;

    Node(int data){
        this -> data = data;
        this -> next = NULL;
    }
};

void InsertAtHead(Node* &head, int d){
    // New node create

    Node* temp = new Node(d);
    temp->next = head;
    head = temp;
}

void InsertAtTail(Node* &tail, int d){

    // new node create
    Node* temp = new Node(d);
    tail->next = temp;
    tail = tail -> next; 
}

void InsertAtPosition(Node* &head,Node* &tail, int position, int d){

    if(position == 1){
        InsertAtHead(head,d);
        return ;
    }
    Node* temp = head;
    int cnt = 1;

    while(cnt < position - 1){
        temp = temp -> next;
        cnt++;
    }

    if(temp-> next == NULL){
        InsertAtTail(tail,d);
        return;
    }

    Node* nodeToInsert = new Node(d);
    nodeToInsert->next = temp->next;
    temp->next = nodeToInsert;
}

void print(Node* &head){
    Node* temp = head;

    while(temp != NULL){
        cout<<temp-> data <<" ";
        temp = temp -> next;
    }
    cout<<endl;
}

int main(){

    //create a new node
    Node* node1 = new Node(10);
    
   // cout<< node1->data <<" "<< node1->next<<endl;

    //head pointed to node1
    Node* head = node1;
    Node* tail = node1;
    print(head);

    InsertAtHead(head,12);
    print(head);


    InsertAtTail(tail,14);
    print(head);

    InsertAtPosition(head,tail,2,15);
    print(head);
}