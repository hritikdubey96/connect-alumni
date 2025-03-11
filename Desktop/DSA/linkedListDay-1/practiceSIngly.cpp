#include<iostream>
using namespace std;

class Node{

    public:

    int data;
    Node* next;

    Node(int data){
        this -> data = data;
        this -> next = NULL;
    }

    ~Node(){
        if(this -> next != NULL){
            delete next;
            this -> next = next;
        }
        cout<<"Memory freed for node with data: "<<this -> data<<endl;

    }
};

void insertAtHead(Node* &head , int data){
    Node* temp = new Node(data);
    temp -> next = head;
    head = temp;
}

void InsertAtTail(Node* &tail, int data){
    Node* temp = new Node(data);
    tail -> next = temp;
    tail = temp;
}

void InsertAtPosition(Node* &head, Node* &tail, int position, int data){
    if(position == 1){
        insertAtHead(head,data);
        return ;
    }
    int cnt = 1;
    Node* temp = head;
    while(cnt < position - 1){
        temp = temp -> next;
        cnt++;
    }

    if(temp -> next == NULL){
        InsertAtTail(tail,data);
        return ;
    }
    Node* nodeToInsert = new Node(data);
    nodeToInsert -> next = temp -> next;
    temp -> next = nodeToInsert;

}

void print(Node* &head){
    Node* temp = head;
    while(temp != NULL){
        cout<<temp -> data<<" ";
        temp = temp -> next;
    }
    cout<<endl;
}

int main(){

    Node* node = new Node(10);
    Node* head = node;
    Node* tail = node;
    print(head);

    insertAtHead(head,20);
    print(head);

    InsertAtTail(tail,30);
    print(head);

    InsertAtPosition(head,tail,3,40);
    print(head);
    cout<<"Head = "<<head->data<<endl;
    cout<<"Tail = "<<tail->data<<endl;


    delete(head);

    cout<<"Head = "<<head->data<<endl;
    cout<<"Tail = "<<tail->data<<endl;



    return 0;
}